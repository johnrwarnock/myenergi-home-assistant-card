#!/usr/bin/env python3
"""Create/refresh the admin-only "myenergi dev" dashboard on HA.

Copies the flow card's config from the live dashboard (source_dashboard in
local.json) and shows it twice: as the dev build (custom:myenergi-flow-card-dev,
plus dev_overlay from local.json) and as the current HACS release, side by side.
Never writes to the live dashboard.

Re-run after changing the live card's config to pick the changes up.
"""
import copy, json, subprocess, sys, tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from local_config import load  # noqa: E402

LOCAL = load()

HOST = LOCAL["ssh_host"]
SOURCE_DASHBOARD = LOCAL["source_dashboard"]
DEV_DASHBOARD = LOCAL.get("dev_dashboard", "myenergi-dev")
HERE = Path(__file__).parent


def ws(cmds):
    subprocess.run(["ssh", HOST, "cat > /tmp/ha_ws.py"], stdin=open(HERE / "ha_ws.py"), check=True)
    with tempfile.TemporaryFile("w+") as f:
        json.dump(cmds, f)
        f.seek(0)
        out = subprocess.run(["ssh", HOST, "cat > /tmp/ha_ws_cmds.json && python3 /tmp/ha_ws.py /tmp/ha_ws_cmds.json"],
                             stdin=f, capture_output=True, text=True, check=True).stdout
    results = json.loads(out)
    for r in results:
        if not r["success"]:
            sys.exit(f"{r['type']} failed: {r['error']}")
    return [r["result"] for r in results]


def find_card(o):
    if isinstance(o, dict):
        if o.get("type") == "custom:myenergi-flow-card":
            return o
        vals = o.values()
    elif isinstance(o, list):
        vals = o
    else:
        return None
    for v in vals:
        if (hit := find_card(v)) is not None:
            return hit
    return None


def main():
    dashboards, live = ws([{"type": "lovelace/dashboards/list"},
                           {"type": "lovelace/config", "url_path": SOURCE_DASHBOARD}])
    card = find_card(live)
    if card is None:
        sys.exit(f"No custom:myenergi-flow-card found on {SOURCE_DASHBOARD}")

    cmds = []
    if not any(d["url_path"] == DEV_DASHBOARD for d in dashboards):
        cmds.append({"type": "lovelace/dashboards/create", "url_path": DEV_DASHBOARD,
                     "title": "myenergi dev", "icon": "mdi:flask-outline",
                     "require_admin": True, "show_in_sidebar": True, "mode": "storage"})

    dev = copy.deepcopy(card)
    dev["type"] = "custom:myenergi-flow-card-dev"
    dev.update(LOCAL.get("dev_overlay", {}))  # config for features not in the release yet
    heading = lambda text: {"type": "heading", "heading": text, "heading_style": "title"}
    config = {
        "title": "myenergi dev",
        "views": [{
            "title": "Flow card",
            "path": "flow",
            "type": "sections",
            "max_columns": 2,
            "sections": [
                {"type": "grid", "cards": [heading("Dev build"), dev]},
                {"type": "grid", "cards": [heading("Release (HACS)"), copy.deepcopy(card)]},
            ],
        }],
    }
    cmds.append({"type": "lovelace/config/save", "url_path": DEV_DASHBOARD, "config": config})
    ws(cmds)
    print(f"{'Created' if len(cmds) == 2 else 'Updated'} dashboard /{DEV_DASHBOARD}/flow from /{SOURCE_DASHBOARD}")


if __name__ == "__main__":
    main()
