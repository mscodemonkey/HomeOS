# Development

## Local checks

```sh
uv sync --all-groups
uv run ruff check custom_components tests
uv run pytest
npm --prefix frontend ci
npm --prefix frontend run check
npm --prefix frontend run build:integration
./scripts/validate-package.sh
```

Use `npm --prefix frontend run dev` for standalone mock mode. Vite sets mock mode explicitly; production builds default to the injected Home Assistant adapter and fail closed if the panel context is absent.

## Test Home Assistant validation

Use a disposable/non-production Home Assistant instance on the provisional minimum `2025.12.x`, then repeat on the current stable release. Never copy a long-lived access token into HomeOS.

1. Build with `npm --prefix frontend run build:integration`.
2. Copy or symlink `custom_components/homeos` into the test instance's `config/custom_components/`.
3. Restart Home Assistant, add **HomeOS** from Devices & services, and open the sidebar panel.
4. Record HA version, browser, panel load result, console errors, connection mode, and state/registry counts in `docs/validation/` (create a dated Markdown record; redact names and IDs not needed as evidence).
5. Save a diagnostic note. Record the returned revision, reload the panel, restart HA, and prove the same note and revision remain.
6. With explicit owner permission, enter the designated non-critical `light.*` entity ID. Confirm **Turn on**, observe confirmed state, then confirm **Turn off** and observe confirmed state. Record service errors or permission denial faithfully.
7. Repeat registry retrieval with a restricted test user. No control should be offered for an unavailable entity or disconnected session.
8. Remove the config entry and verify the sidebar panel/static resource unload while existing dashboards, devices, entities, and automations remain unchanged.

Do not check credentials, `.storage` contents, or identifying entity dumps into Git.

## HACS validation

Run the package script locally and the HACS validation action in CI. After the repository is hosted, add it to HACS as a custom integration repository, install it, restart as directed, add the integration, and record the result. Publication requires owner approval.
