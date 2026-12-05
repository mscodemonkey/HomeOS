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

    saved = await storage.async_update(
        0, {"schemaVersion": 1, "diagnosticNote": "phase zero"}
    )
    assert saved["revision"] == 1

    reloaded = HomeOSStorage(hass)
    result = await reloaded.async_load()
    assert result == saved


async def test_storage_rejects_stale_revision(hass):
    storage = HomeOSStorage(hass)
    await storage.async_update(0, {"schemaVersion": 1, "diagnosticNote": "current"})
    with pytest.raises(RevisionConflictError):
        await storage.async_update(0, {"schemaVersion": 1, "diagnosticNote": "stale"})


async def test_storage_rejects_unknown_schema(hass):
    storage = HomeOSStorage(hass)
    with pytest.raises(InvalidConfigError):
        await storage.async_update(0, {"schemaVersion": 2, "diagnosticNote": "future"})
