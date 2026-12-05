"""WebSocket permission boundary tests."""

from types import SimpleNamespace
from unittest.mock import Mock

from custom_components.homeos.websocket import _require_admin


def test_admin_user_can_write_configuration() -> None:
    connection = SimpleNamespace(user=SimpleNamespace(is_admin=True), send_error=Mock())

    assert _require_admin(connection, 7)
    connection.send_error.assert_not_called()


def test_non_admin_user_cannot_write_configuration() -> None:
    connection = SimpleNamespace(user=SimpleNamespace(is_admin=False), send_error=Mock())

    assert not _require_admin(connection, 7)
    connection.send_error.assert_called_once_with(
        7, "unauthorized", "Administrator access is required"
    )
