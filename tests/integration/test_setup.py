"""Tests for HomeOS setup and unload lifecycle."""

from unittest.mock import AsyncMock, Mock, patch

from custom_components.homeos import async_setup, async_setup_entry, async_unload_entry
from custom_components.homeos.const import DOMAIN


async def test_setup_entry_registers_and_unloads_panel(hass):
    """The config entry owns panel registration without touching HA objects."""
    assert await async_setup(hass, {})
    entry = Mock()

    with (
        patch("custom_components.homeos.async_register_panel", new=AsyncMock()) as register,
        patch("custom_components.homeos.async_remove_panel") as remove,
    ):
        assert await async_setup_entry(hass, entry)
        register.assert_awaited_once_with(hass)

        assert await async_unload_entry(hass, entry)
        remove.assert_called_once_with(hass)

    assert "storage" in hass.data[DOMAIN]
