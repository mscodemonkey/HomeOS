"""HomeOS Phase 0 custom integration."""

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv

from .const import DOMAIN
from .panel import async_register_panel, async_remove_panel
from .storage import HomeOSStorage
from .websocket import async_register_commands

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """Initialise shared integration data."""
    hass.data.setdefault(DOMAIN, {})
    hass.data[DOMAIN]["storage"] = HomeOSStorage(hass)
    async_register_commands(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Register the panel for the single config entry."""
    if DOMAIN not in hass.data:
        await async_setup(hass, {})
    await hass.data[DOMAIN]["storage"].async_load()
    await async_register_panel(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Remove HomeOS runtime UI without changing Home Assistant objects."""
    async_remove_panel(hass)
    return True
