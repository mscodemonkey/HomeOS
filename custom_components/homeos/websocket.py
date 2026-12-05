"""Authenticated HomeOS WebSocket API."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant

from .const import DOMAIN, MAX_DIAGNOSTIC_NOTE_LENGTH, VERSION
from .storage import HomeOSStorage, InvalidConfigError, RevisionConflictError

TYPE_INFO = f"{DOMAIN}/info"
TYPE_CONFIG_GET = f"{DOMAIN}/config/get"
TYPE_CONFIG_UPDATE = f"{DOMAIN}/config/update"


def _require_admin(connection: websocket_api.ActiveConnection, msg_id: int) -> bool:
    """Reject configuration writes from non-admin Home Assistant users."""
    if connection.user.is_admin:
        return True
    connection.send_error(msg_id, "unauthorized", "Administrator access is required")
    return False


def async_register_commands(hass: HomeAssistant) -> None:
    """Register each command once for the integration lifetime."""
    if hass.data[DOMAIN].get("websocket_registered"):
        return
    websocket_api.async_register_command(hass, websocket_info)
    websocket_api.async_register_command(hass, websocket_config_get)
    websocket_api.async_register_command(hass, websocket_config_update)
    hass.data[DOMAIN]["websocket_registered"] = True


@websocket_api.websocket_command({vol.Required("type"): TYPE_INFO})
@websocket_api.async_response
async def websocket_info(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Return non-sensitive installation information."""
    connection.send_result(
        msg["id"],
        {
            "version": VERSION,
            "authenticated": True,
            "userId": connection.user.id,
            "isAdmin": connection.user.is_admin,
            "phase": 1,
        },
    )


@websocket_api.websocket_command({vol.Required("type"): TYPE_CONFIG_GET})
@websocket_api.async_response
async def websocket_config_get(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Return the current versioned configuration."""
    storage: HomeOSStorage = hass.data[DOMAIN]["storage"]
    connection.send_result(msg["id"], await storage.async_load())


@websocket_api.websocket_command(
    {
        vol.Required("type"): TYPE_CONFIG_UPDATE,
        vol.Required("expectedRevision"): vol.All(int, vol.Range(min=0)),
        vol.Required("configuration"): {
            vol.Required("schemaVersion"): 1,
            vol.Optional("diagnosticNote", default=""): vol.All(
                str, vol.Length(max=MAX_DIAGNOSTIC_NOTE_LENGTH)
            ),
        },
    }
)
@websocket_api.async_response
async def websocket_config_update(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Persist a validated configuration with optimistic concurrency."""
    if not _require_admin(connection, msg["id"]):
        return
    storage: HomeOSStorage = hass.data[DOMAIN]["storage"]
    try:
        result = await storage.async_update(msg["expectedRevision"], msg["configuration"])
    except RevisionConflictError as err:
        connection.send_error(msg["id"], "revision_conflict", str(err))
        return
    except InvalidConfigError as err:
        connection.send_error(msg["id"], "invalid_config", str(err))
        return
    connection.send_result(msg["id"], result)
