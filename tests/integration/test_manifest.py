"""Static assertions for integration metadata."""

import json
from pathlib import Path


def test_manifest_is_versioned_and_has_no_runtime_dependencies():
    manifest = json.loads(
        Path("custom_components/homeos/manifest.json").read_text(encoding="utf-8")
    )
    assert manifest["domain"] == "homeos"
    assert manifest["config_flow"] is True
    assert manifest["requirements"] == []
    assert manifest["version"] == "0.2.11"
