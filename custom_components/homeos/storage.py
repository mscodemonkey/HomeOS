"""Versioned, revision-checked storage for HomeOS."""

from __future__ import annotations

from copy import deepcopy
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import MAX_DIAGNOSTIC_NOTE_LENGTH, SCHEMA_VERSION, STORAGE_KEY, STORAGE_VERSION

DEFAULT_CONFIG: dict[str, Any] = {
    "schemaVersion": SCHEMA_VERSION,
    "diagnosticNote": "",
}


class RevisionConflictError(Exception):
    """Raised when a client writes an obsolete revision."""


class InvalidConfigError(Exception):
    """Raised when Phase 0 configuration is invalid."""


class HomeOSStorage:
    """Own the authoritative HomeOS configuration envelope."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self._data: dict[str, Any] | None = None

    async def async_load(self) -> dict[str, Any]:
        """Load once, recovering to explicit defaults for missing storage."""
        if self._data is None:
            stored = await self._store.async_load()
            self._data = self._validate_envelope(stored) if stored else self._default_envelope()
        return deepcopy(self._data)

    async def async_update(
        self, expected_revision: int, configuration: dict[str, Any]
    ) -> dict[str, Any]:
        """Validate and persist a configuration if its revision is current."""
        current = await self.async_load()
        if current["revision"] != expected_revision:
            raise RevisionConflictError(
                f"Expected revision {expected_revision}; current revision is {current['revision']}"
            )

        validated = self._validate_configuration(configuration)
        self._data = {
            "schemaVersion": SCHEMA_VERSION,
            "revision": expected_revision + 1,
            "configuration": validated,
        }
        await self._store.async_save(self._data)
        return deepcopy(self._data)

    @staticmethod
    def _default_envelope() -> dict[str, Any]:
        return {
            "schemaVersion": SCHEMA_VERSION,
            "revision": 0,
            "configuration": deepcopy(DEFAULT_CONFIG),
        }

    @classmethod
    def _validate_envelope(cls, value: Any) -> dict[str, Any]:
        if not isinstance(value, dict):
            raise InvalidConfigError("Stored configuration envelope must be an object")
        if value.get("schemaVersion") != SCHEMA_VERSION:
            raise InvalidConfigError("Stored configuration schema requires a migration")
        revision = value.get("revision")
        if not isinstance(revision, int) or revision < 0:
            raise InvalidConfigError("Stored revision must be a non-negative integer")
        return {
            "schemaVersion": SCHEMA_VERSION,
            "revision": revision,
            "configuration": cls._validate_configuration(value.get("configuration")),
        }

    @staticmethod
    def _validate_configuration(value: Any) -> dict[str, Any]:
        if not isinstance(value, dict):
            raise InvalidConfigError("Configuration must be an object")
        if value.get("schemaVersion") != SCHEMA_VERSION:
            raise InvalidConfigError("Configuration schemaVersion must be 1")
        note = value.get("diagnosticNote", "")
        if not isinstance(note, str) or len(note) > MAX_DIAGNOSTIC_NOTE_LENGTH:
            raise InvalidConfigError(
                "diagnosticNote must be a string of at most "
                f"{MAX_DIAGNOSTIC_NOTE_LENGTH} characters"
            )
        return {"schemaVersion": SCHEMA_VERSION, "diagnosticNote": note}
