import json
from pathlib import Path

DATA_DIR = Path("data")
DATA_DIR.mkdir(exist_ok=True)

def load_history(session_id: str):
    file = DATA_DIR / f"{session_id}.json"
    if not file.exists():
        return []
    return json.loads(file.read_text())

def save_history(session_id: str, history: list):
    file = DATA_DIR / f"{session_id}.json"
    file.write_text(json.dumps(history, indent=2))