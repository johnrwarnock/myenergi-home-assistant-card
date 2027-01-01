#!/usr/bin/env python3
"""Point the dashboard resource at the freshly deployed dev card with a new ?v=.

HA serves /local with a 31-day cache, so a fixed URL keeps old code in browsers.
Changing the resource URL (as HACS does) makes every browser fetch the new file.
Creates the resource if it's missing, and replaces the old loader.js resource.
"""
import json, subprocess, sys, tempfile, time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from local_config import load  # noqa: E402

LOCAL = load()

HOST = LOCAL["ssh_host"]
PREFIX = "/local/myenergi-dev/"
URL = f"{PREFIX}myenergi-flow-card-dev.js?v={int(time.time())}"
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


(resources,) = ws([{"type": "lovelace/resources"}])
ours = [r for r in resources if r["url"].startswith(PREFIX)]
cmds = []
if ours:
    cmds.append({"type": "lovelace/resources/update", "resource_id": ours[0]["id"], "url": URL, "res_type": "module"})
    cmds += [{"type": "lovelace/resources/delete", "resource_id": r["id"]} for r in ours[1:]]
else:
    cmds.append({"type": "lovelace/resources/create", "url": URL, "res_type": "module"})
ws(cmds)
print(f"Resource now {URL}")
