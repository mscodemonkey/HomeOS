"""Register and remove the HomeOS frontend panel."""

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant

from .const import (
    FRONTEND_PATH,
    NAME,
    PANEL_ELEMENT,
    PANEL_ICON,
    PANEL_URL,
    STATIC_URL,
    VERSION,
)


async def async_register_panel(hass: HomeAssistant) -> None:
    """Serve the compiled module and add its sidebar route."""
    entrypoint = FRONTEND_PATH / "homeos-panel.js"
    if not entrypoint.is_file():
        raise FileNotFoundError(
            f"HomeOS frontend is missing at {entrypoint}. Build the integration frontend first."
        )

    await hass.http.async_register_static_paths(
        [StaticPathConfig(STATIC_URL, str(FRONTEND_PATH), cache_headers=False)]
    )
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL,
        webcomponent_name=PANEL_ELEMENT,
        sidebar_title=NAME,
        sidebar_icon=PANEL_ICON,
        module_url=f"{STATIC_URL}/homeos-panel.js?v={VERSION}",
        embed_iframe=False,
        trust_external=False,
        require_admin=False,
    )


def async_remove_panel(hass: HomeAssistant) -> None:
    """Remove the sidebar panel. The HTTP component owns static-route lifetime."""
    frontend.async_remove_panel(hass, PANEL_URL)
