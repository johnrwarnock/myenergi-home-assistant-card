"""Site-specific settings for the dev scripts, from scripts/local.json (not committed)."""
import json, sys
from pathlib import Path

PATH = Path(__file__).parent / "local.json"


def load():
    if not PATH.exists():
        sys.exit(f"Missing {PATH}. Copy local.example.json to local.json and fill it in.")
    return json.load(open(PATH))
