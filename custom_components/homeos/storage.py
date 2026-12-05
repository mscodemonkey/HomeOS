"""Versioned, revision-checked storage for HomeOS."""

from __future__ import annotations

from copy import deepcopy
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import MAX_DIAGNOSTIC_NOTE_LENGTH, SCHEMA_VERSION, STORAGE_KEY, STORAGE_VERSION
from .migrations import migrate_envelope

DEFAULT_CONFIG: dict[str, Any] = {
    "schemaVersion": SCHEMA_VERSION,
    "diagnosticNote": "",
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
            migrated = migrate_envelope(stored) if stored else None
            self._data = self._validate_envelope(migrated) if migrated else self._default_envelope()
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

    @classmethod
    def _validate_configuration(cls, value: Any) -> dict[str, Any]:
        if not isinstance(value, dict):
            raise InvalidConfigError("Configuration must be an object")
        if value.get("schemaVersion") != SCHEMA_VERSION:
            raise InvalidConfigError(f"Configuration schemaVersion must be {SCHEMA_VERSION}")
        note = value.get("diagnosticNote", "")
        if not isinstance(note, str) or len(note) > MAX_DIAGNOSTIC_NOTE_LENGTH:
            raise InvalidConfigError(
                "diagnosticNote must be a string of at most "
                f"{MAX_DIAGNOSTIC_NOTE_LENGTH} characters"
            )
        active_profile_id = value.get("activeProfileId")
        profiles = value.get("profiles")
        if not isinstance(active_profile_id, str) or not isinstance(profiles, dict):
            raise InvalidConfigError("activeProfileId and profiles are required")
        if active_profile_id not in profiles or not profiles:
            raise InvalidConfigError("activeProfileId must reference an existing profile")
        validated_profiles = {
            profile_id: cls._validate_profile(profile_id, profile)
            for profile_id, profile in profiles.items()
        }
        return {
            "schemaVersion": SCHEMA_VERSION,
            "diagnosticNote": note,
            "activeProfileId": active_profile_id,
            "profiles": validated_profiles,
        }

    @staticmethod
    def _validate_profile(profile_id: Any, value: Any) -> dict[str, Any]:
        if not isinstance(profile_id, str) or not profile_id or len(profile_id) > 64:
            raise InvalidConfigError(
                "Profile IDs must be non-empty strings of at most 64 characters"
            )
        if not isinstance(value, dict) or value.get("id") != profile_id:
            raise InvalidConfigError("Profile id must match its profiles key")
        name = value.get("name")
        policy = value.get("newDevicePolicy")
        discovery_initialized = value.get("discoveryInitialized", False)
        known_entities = value.get("knownEntities", [])
        overrides = value.get("entityOverrides", {})
        references = value.get("entityReferences", {})
        groups = value.get("groups", [])
        apps = value.get("apps", {})
        if not isinstance(name, str) or not name.strip() or len(name) > 80:
            raise InvalidConfigError("Profile name must be 1 to 80 characters")
        if policy not in {"auto_include", "ask", "keep_excluded"}:
            raise InvalidConfigError("Invalid newDevicePolicy")
        if not isinstance(discovery_initialized, bool):
            raise InvalidConfigError("discoveryInitialized must be a boolean")
        if not isinstance(known_entities, list) or len(known_entities) > 5000:
            raise InvalidConfigError("knownEntities must be a list with at most 5000 entries")
        validated_known_entities = [
            HomeOSStorage._validate_entity_reference(reference)
            for reference in known_entities
        ]
        if not isinstance(overrides, dict) or len(overrides) > 5000:
            raise InvalidConfigError("entityOverrides must be an object with at most 5000 entries")
        validated_overrides: dict[str, Any] = {}
        for entity_id, override in overrides.items():
            if (
                not isinstance(entity_id, str)
                or "." not in entity_id
                or not isinstance(override, dict)
            ):
                raise InvalidConfigError("Invalid entity override")
            included = override.get("included")
            display_name = override.get("displayName")
            order = override.get("order", 0)
            if included not in {True, False} or not isinstance(order, int) or order < 0:
                raise InvalidConfigError(
                    "Entity override requires included boolean and non-negative order"
                )
            if display_name is not None and (
                not isinstance(display_name, str) or len(display_name) > 100
            ):
                raise InvalidConfigError("displayName must be at most 100 characters")
            validated_overrides[entity_id] = {"included": included, "order": order}
            if display_name:
                validated_overrides[entity_id]["displayName"] = display_name
        if not isinstance(references, dict) or len(references) > 5000:
            raise InvalidConfigError("entityReferences must be an object with at most 5000 entries")
        validated_references: dict[str, Any] = {}
        for configured_id, reference in references.items():
            if (
                not isinstance(configured_id, str)
                or "." not in configured_id
                or not isinstance(reference, dict)
            ):
                raise InvalidConfigError("Invalid entity reference")
            validated_references[configured_id] = HomeOSStorage._validate_entity_reference(
                reference
            )
        if not isinstance(groups, list) or len(groups) > 500:
            raise InvalidConfigError("groups must be a list with at most 500 entries")
        validated_groups = []
        group_ids: set[str] = set()
        for group in groups:
            if not isinstance(group, dict):
                raise InvalidConfigError("Invalid group")
            group_id, group_name, entity_ids = (
                group.get("id"),
                group.get("name"),
                group.get("entityIds"),
            )
            if (
                not isinstance(group_id, str)
                or not group_id
                or group_id in group_ids
                or len(group_id) > 64
            ):
                raise InvalidConfigError("Group IDs must be unique non-empty strings")
            if not isinstance(group_name, str) or not group_name.strip() or len(group_name) > 80:
                raise InvalidConfigError("Group name must be 1 to 80 characters")
            if (
                not isinstance(entity_ids, list)
                or len(entity_ids) > 5000
                or any(not isinstance(item, str) or "." not in item for item in entity_ids)
            ):
                raise InvalidConfigError("Group entityIds must be valid entity IDs")
            group_ids.add(group_id)
            validated_groups.append(
                {"id": group_id, "name": group_name, "entityIds": list(dict.fromkeys(entity_ids))}
            )
        if not isinstance(apps, dict) or len(apps) > 100:
            raise InvalidConfigError("apps must be an object with at most 100 entries")
        validated_apps = {
            app_id: HomeOSStorage._validate_app_config(app_id, app_config)
            for app_id, app_config in apps.items()
        }
        return {
            "id": profile_id,
            "name": name.strip(),
            "newDevicePolicy": policy,
            "discoveryInitialized": discovery_initialized,
            "knownEntities": validated_known_entities,
            "entityOverrides": validated_overrides,
            "entityReferences": validated_references,
            "groups": validated_groups,
            "apps": validated_apps,
        }

    @staticmethod
    def _validate_entity_reference(reference: Any) -> dict[str, Any]:
        if not isinstance(reference, dict):
            raise InvalidConfigError("Invalid entity reference")
        entity_id = reference.get("entityId")
        platform = reference.get("platform")
        unique_id = reference.get("uniqueId")
        if not isinstance(entity_id, str) or "." not in entity_id:
            raise InvalidConfigError("Entity reference requires a valid entityId")
        if platform is not None and (not isinstance(platform, str) or len(platform) > 100):
            raise InvalidConfigError("Entity reference platform must be at most 100 characters")
        if unique_id is not None and (not isinstance(unique_id, str) or len(unique_id) > 500):
            raise InvalidConfigError("Entity reference uniqueId must be at most 500 characters")
        validated = {"entityId": entity_id}
        if platform:
            validated["platform"] = platform
        if unique_id:
            validated["uniqueId"] = unique_id
        return validated

    @staticmethod
    def _validate_app_config(app_id: Any, value: Any) -> dict[str, Any]:
        if (
            not isinstance(app_id, str)
            or not app_id
            or len(app_id) > 64
            or not isinstance(value, dict)
        ):
            raise InvalidConfigError("Invalid app discovery configuration")
        mode = value.get("inclusionMode")
        explicit = value.get("explicitEntities", [])
        excluded = value.get("excludedEntities", [])
        rules = value.get("rules", [])
        if mode not in {"automatic", "manual", "rules"}:
            raise InvalidConfigError("Invalid inclusionMode")
        for entity_list in (explicit, excluded):
            if not isinstance(entity_list, list) or any(
                not isinstance(item, str) or "." not in item for item in entity_list
            ):
                raise InvalidConfigError("App entity selections must contain entity IDs")
        if not isinstance(rules, list) or len(rules) > 100:
            raise InvalidConfigError("App rules must be a list with at most 100 entries")
        validated_rules = []
        for rule in rules:
            if not isinstance(rule, dict) or not isinstance(rule.get("id"), str):
                raise InvalidConfigError("Invalid inclusion rule")
            validated_rule = {"id": rule["id"]}
            for key in (
                "areaIds",
                "floorIds",
                "labelIds",
                "domains",
                "deviceClasses",
                "capabilities",
            ):
                values = rule.get(key, [])
                if not isinstance(values, list) or any(
                    not isinstance(item, str) for item in values
                ):
                    raise InvalidConfigError(f"Rule {key} must be a string list")
                validated_rule[key] = list(dict.fromkeys(values))
            validated_rules.append(validated_rule)
        return {
            "inclusionMode": mode,
            "explicitEntities": list(dict.fromkeys(explicit)),
            "excludedEntities": list(dict.fromkeys(excluded)),
            "rules": validated_rules,
        }
