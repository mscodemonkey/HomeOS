"""Explicit HomeOS configuration migrations."""

from __future__ import annotations

from copy import deepcopy
from typing import Any


def migrate_envelope(value: dict[str, Any]) -> dict[str, Any]:
    """Migrate a stored envelope to the current Phase 2 schema."""
    if value.get("schemaVersion") != 1:
        return value
    old_config = value.get("configuration") or {}
    return {
        "schemaVersion": 2,
        "revision": value.get("revision", 0),
        "configuration": {
            "schemaVersion": 2,
            "diagnosticNote": old_config.get("diagnosticNote", ""),
            "activeProfileId": "default",
            "profiles": {
                "default": {
                    "id": "default",
                    "name": "Home",
                    "newDevicePolicy": "ask",
                    "discoveryInitialized": False,
                    "knownEntities": [],
                    "entityOverrides": {},
                    "entityReferences": {},
                    "groups": [],
                    "apps": {},
                }
            },
        },
    }


def copy_migrated(value: dict[str, Any]) -> dict[str, Any]:
    """Return a defensive migrated copy for callers and tests."""
    return deepcopy(migrate_envelope(value))
