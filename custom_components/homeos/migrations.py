"""Explicit HomeOS configuration migrations."""

from __future__ import annotations

from copy import deepcopy
from typing import Any


def migrate_envelope(value: dict[str, Any]) -> dict[str, Any]:
    """Migrate a stored envelope one explicit schema step at a time."""
    migrated = deepcopy(value)
    if migrated.get("schemaVersion") == 1:
        old_config = migrated.get("configuration") or {}
        migrated = {
            "schemaVersion": 2,
            "revision": migrated.get("revision", 0),
            "configuration": {
                "schemaVersion": 2,
                "diagnosticNote": old_config.get("diagnosticNote", ""),
                "activeProfileId": "default",
                "profiles": {"default": _phase_two_profile()},
            },
        }
    if migrated.get("schemaVersion") == 2:
        configuration = deepcopy(migrated.get("configuration") or {})
        profiles = configuration.get("profiles") or {}
        configuration["schemaVersion"] = 3
        configuration["profiles"] = {
            profile_id: {
                **profile,
                "appearance": {
                    "wallpaper": "default-blue",
                    "iconSize": "medium",
                    "showLabels": True,
                    "badgesEnabled": True,
                    "badgeApps": {},
                },
                "homeScreen": {
                    "pages": [{"id": "main", "name": "Home", "items": []}],
                    "dock": [],
                    "columns": 12,
                },
                "controlCentre": {"items": []},
            }
            for profile_id, profile in profiles.items()
        }
        migrated = {
            "schemaVersion": 3,
            "revision": migrated.get("revision", 0),
            "configuration": configuration,
        }
    return migrated


def _phase_two_profile() -> dict[str, Any]:
    return {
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


def copy_migrated(value: dict[str, Any]) -> dict[str, Any]:
    """Return a defensive migrated copy for callers and tests."""
    return deepcopy(migrate_envelope(value))
