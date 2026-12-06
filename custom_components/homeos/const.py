"""Constants for HomeOS."""

from pathlib import Path

DOMAIN = "homeos"
NAME = "HomeOS"
VERSION = "0.2.11"
PANEL_URL = "homeos"
PANEL_ELEMENT = "homeos-panel"
PANEL_ICON = "mdi:home-assistant"
STATIC_URL = "/homeos_static"
FRONTEND_PATH = Path(__file__).parent / "frontend" / "dist"
STORAGE_KEY = f"{DOMAIN}.config"
STORAGE_VERSION = 1
SCHEMA_VERSION = 2
MAX_DIAGNOSTIC_NOTE_LENGTH = 500
