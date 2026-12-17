"""Tests for versioned, conflict-safe configuration persistence."""

import pytest

from custom_components.homeos.storage import (
    HomeOSStorage,
    InvalidConfigError,
    RevisionConflictError,
)


async def test_storage_persists_and_reloads(hass):
    storage = HomeOSStorage(hass)
    initial = await storage.async_load()
    assert initial["revision"] == 0

    configuration = initial["configuration"]
    configuration["diagnosticNote"] = "phase two"
    saved = await storage.async_update(0, configuration)
    assert saved["revision"] == 1

    reloaded = HomeOSStorage(hass)
    result = await reloaded.async_load()
    assert result == saved


async def test_storage_rejects_stale_revision(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    await storage.async_update(0, configuration)
    with pytest.raises(RevisionConflictError):
        await storage.async_update(0, configuration)


async def test_storage_rejects_unknown_schema(hass):
    storage = HomeOSStorage(hass)
    with pytest.raises(InvalidConfigError):
        await storage.async_update(0, {"schemaVersion": 99, "diagnosticNote": "future"})


async def test_storage_migrates_phase_zero_configuration(hass):
    storage = HomeOSStorage(hass)
    await storage._store.async_save(
        {
            "schemaVersion": 1,
            "revision": 4,
            "configuration": {"schemaVersion": 1, "diagnosticNote": "preserved"},
        }
    )

    migrated = await storage.async_load()

    assert migrated["schemaVersion"] == 3
    assert migrated["revision"] == 4
    assert migrated["configuration"]["diagnosticNote"] == "preserved"
    assert migrated["configuration"]["activeProfileId"] == "default"
    assert (
        migrated["configuration"]["profiles"]["default"]["homeScreen"]["pages"][0]["id"] == "main"
    )


async def test_storage_migrates_phase_two_layout_defaults(hass):
    storage = HomeOSStorage(hass)
    phase_two_profile = {
        "id": "default",
        "name": "Home",
        "newDevicePolicy": "ask",
        "discoveryInitialized": True,
        "knownEntities": [],
        "entityOverrides": {},
        "entityReferences": {},
        "groups": [],
        "apps": {},
    }
    await storage._store.async_save(
        {
            "schemaVersion": 2,
            "revision": 9,
            "configuration": {
                "schemaVersion": 2,
                "diagnosticNote": "kept",
                "activeProfileId": "default",
                "profiles": {"default": phase_two_profile},
            },
        }
    )

    migrated = await storage.async_load()

    profile = migrated["configuration"]["profiles"]["default"]
    assert migrated["revision"] == 9
    assert migrated["configuration"]["diagnosticNote"] == "kept"
    assert profile["discoveryInitialized"] is True
    assert profile["homeScreen"] == {
        "pages": [{"id": "main", "name": "Home", "items": []}],
        "dock": [],
        "columns": 12,
    }


async def test_storage_validates_phase_three_layout(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    profile = configuration["profiles"]["default"]
    profile["homeScreen"] = {
        "pages": [
            {
                "id": "main",
                "name": "Home",
                "items": [
                    {
                        "id": "lights-app",
                        "type": "app",
                        "appId": "lights",
                        "position": {"x": 0, "y": 0, "width": 1, "height": 1},
                    },
                    {
                        "id": "clock-1",
                        "type": "widget",
                        "widgetType": "clock",
                        "configuration": {"showSeconds": False, "hour12": True},
                        "position": {"x": 1, "y": 0, "width": 2, "height": 1},
                    },
                ],
            }
        ],
        "dock": ["lights-app"],
    }

    saved = await storage.async_update(0, configuration)

    assert saved["configuration"]["profiles"]["default"]["homeScreen"]["dock"] == ["lights-app"]
    assert saved["configuration"]["profiles"]["default"]["homeScreen"]["columns"] == 4


async def test_storage_rejects_dock_reference_to_missing_item(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    configuration["profiles"]["default"]["homeScreen"]["dock"] = ["missing"]

    with pytest.raises(InvalidConfigError):
        await storage.async_update(0, configuration)


async def test_storage_validates_folder_membership(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    configuration["profiles"]["default"]["homeScreen"] = {
        "pages": [
            {
                "id": "main",
                "name": "Home",
                "items": [
                    {
                        "id": "sensors-app",
                        "type": "app",
                        "appId": "sensors",
                        "position": {"x": 0, "y": 0, "width": 1, "height": 1},
                    },
                    {
                        "id": "monitoring-folder",
                        "type": "folder",
                        "name": "Monitoring",
                        "appIds": ["sensors"],
                        "position": {"x": 0, "y": 0, "width": 1, "height": 1},
                    },
                ],
            }
        ],
        "dock": [],
    }

    saved = await storage.async_update(0, configuration)

    assert saved["configuration"]["profiles"]["default"]["homeScreen"]["pages"][0]["items"][1][
        "appIds"
    ] == ["sensors"]


async def test_storage_rejects_missing_or_docked_folder_members(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    configuration["profiles"]["default"]["homeScreen"] = {
        "pages": [
            {
                "id": "main",
                "name": "Home",
                "items": [
                    {
                        "id": "sensors-app",
                        "type": "app",
                        "appId": "sensors",
                        "position": {"x": 0, "y": 0, "width": 1, "height": 1},
                    },
                    {
                        "id": "monitoring-folder",
                        "type": "folder",
                        "name": "Monitoring",
                        "appIds": ["missing"],
                        "position": {"x": 0, "y": 0, "width": 1, "height": 1},
                    },
                ],
            }
        ],
        "dock": [],
    }
    with pytest.raises(InvalidConfigError):
        await storage.async_update(0, configuration)

    configuration["profiles"]["default"]["homeScreen"]["pages"][0]["items"][1]["appIds"] = [
        "sensors"
    ]
    configuration["profiles"]["default"]["homeScreen"]["dock"] = ["sensors-app"]
    with pytest.raises(InvalidConfigError):
        await storage.async_update(0, configuration)


async def test_storage_validates_clock_widget_configuration_and_size(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    widget = {
        "id": "clock-1",
        "type": "widget",
        "widgetType": "clock",
        "configuration": {"showSeconds": False, "hour12": True},
        "position": {"x": 0, "y": 0, "width": 2, "height": 1},
    }
    configuration["profiles"]["default"]["homeScreen"]["pages"][0]["items"] = [widget]

    saved = await storage.async_update(0, configuration)
    assert (
        saved["configuration"]["profiles"]["default"]["homeScreen"]["pages"][0]["items"][0][
            "widgetType"
        ]
        == "clock"
    )

    widget["configuration"]["showSeconds"] = "yes"
    with pytest.raises(InvalidConfigError):
        await storage.async_update(1, configuration)

    widget["configuration"]["showSeconds"] = False
    widget["position"]["width"] = 3
    with pytest.raises(InvalidConfigError):
        await storage.async_update(1, configuration)


async def test_storage_validates_entity_widget_configuration_and_size(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    widget = {
        "id": "sensor-1",
        "type": "widget",
        "widgetType": "sensor",
        "configuration": {"entityId": "sensor.temperature", "name": "Room"},
        "position": {"x": 0, "y": 0, "width": 2, "height": 1},
    }
    configuration["profiles"]["default"]["homeScreen"]["pages"][0]["items"] = [widget]

    saved = await storage.async_update(0, configuration)
    assert saved["configuration"]["profiles"]["default"]["homeScreen"]["pages"][0]["items"][0][
        "configuration"
    ] == {"entityId": "sensor.temperature", "name": "Room"}

    widget["configuration"]["entityId"] = "invalid"
    with pytest.raises(InvalidConfigError):
        await storage.async_update(1, configuration)

    widget["widgetType"] = "climate"
    widget["position"] = {"x": 0, "y": 0, "width": 2, "height": 1}
    with pytest.raises(InvalidConfigError):
        await storage.async_update(1, configuration)

    widget["configuration"]["entityId"] = "sensor.temperature"
    widget["position"]["width"] = 4
    with pytest.raises(InvalidConfigError):
        await storage.async_update(1, configuration)


async def test_storage_validates_groups_and_entity_overrides(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    profile = configuration["profiles"]["default"]
    profile["entityOverrides"] = {
        "light.kitchen": {"included": False, "displayName": "Ceiling", "order": 1}
    }
    profile["groups"] = [{"id": "evening", "name": "Evening", "entityIds": ["light.kitchen"]}]

    saved = await storage.async_update(0, configuration)

    assert saved["configuration"]["profiles"]["default"]["groups"][0]["id"] == "evening"


async def test_storage_validates_appearance_badges_and_control_centre(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    profile = configuration["profiles"]["default"]
    profile["appearance"]["badgeApps"] = {"lights": False}
    profile["controlCentre"]["items"] = [
        {
            "id": "light-control",
            "type": "entity",
            "targetId": "light.hall",
            "name": "Hall light",
            "size": "wide",
        }
    ]

    saved = await storage.async_update(0, configuration)
    saved_profile = saved["configuration"]["profiles"]["default"]
    assert saved_profile["appearance"]["badgeApps"] == {"lights": False}
    assert saved_profile["controlCentre"]["items"][0]["targetId"] == "light.hall"

    profile["controlCentre"]["items"][0]["size"] = "huge"
    with pytest.raises(InvalidConfigError):
        await storage.async_update(1, configuration)


async def test_storage_validates_app_rules_and_deduplicates_selections(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    configuration["profiles"]["default"]["apps"] = {
        "lights": {
            "inclusionMode": "rules",
            "explicitEntities": ["light.kitchen", "light.kitchen"],
            "excludedEntities": ["light.garage"],
            "rules": [
                {
                    "id": "ground-floor",
                    "areaIds": [],
                    "floorIds": ["ground"],
                    "labelIds": [],
                    "domains": ["light"],
                    "deviceClasses": [],
                    "capabilities": ["brightness", "brightness"],
                }
            ],
        }
    }

    saved = await storage.async_update(0, configuration)

    lights = saved["configuration"]["profiles"]["default"]["apps"]["lights"]
    assert lights["explicitEntities"] == ["light.kitchen"]
    assert lights["rules"][0]["floorIds"] == ["ground"]
    assert lights["rules"][0]["capabilities"] == ["brightness"]


async def test_storage_preserves_stable_entity_references(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    configuration["profiles"]["default"]["entityReferences"] = {
        "light.old_name": {
            "entityId": "light.old_name",
            "platform": "hue",
            "uniqueId": "stable-123",
        }
    }

    saved = await storage.async_update(0, configuration)

    assert saved["configuration"]["profiles"]["default"]["entityReferences"] == {
        "light.old_name": {
            "entityId": "light.old_name",
            "platform": "hue",
            "uniqueId": "stable-123",
        }
    }


async def test_storage_persists_discovery_baseline(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    profile = configuration["profiles"]["default"]
    profile["discoveryInitialized"] = True
    profile["knownEntities"] = [{"entityId": "light.hall", "platform": "hue", "uniqueId": "hue-1"}]

    saved = await storage.async_update(0, configuration)
    stored_profile = saved["configuration"]["profiles"]["default"]

    assert stored_profile["discoveryInitialized"] is True
    assert stored_profile["knownEntities"] == profile["knownEntities"]


async def test_storage_rejects_invalid_discovery_baseline(hass):
    storage = HomeOSStorage(hass)
    configuration = (await storage.async_load())["configuration"]
    configuration["profiles"]["default"]["knownEntities"] = [{"entityId": "invalid"}]

    with pytest.raises(InvalidConfigError):
        await storage.async_update(0, configuration)
