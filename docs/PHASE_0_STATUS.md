# Phase 0 — Technical Validation status

Last updated: 2026-12-05 (Australia/Brisbane)

**Gate: OPEN — do not start Phase 1.** Local implementation and automated checks are not evidence of successful installation or real-device operation.

## Exit criteria

| Criterion | Status | Required evidence |
|---|---|---|
| Repository and Python/frontend environments | Local checks pass; CI pending | Clean CI run on supported versions |
| Minimal custom panel registers and opens | Passed on HA 2026.11.1 | Repeat on provisional minimum HA |
| React mounts inside panel | Passed after bundle compatibility fix | Repeat on provisional minimum HA |
| Existing authenticated connection reused; no manual token | Passed on HA 2026.11.1 | Repeat on provisional minimum HA |
| States retrieved | Passed on HA 2026.11.1 | Repeat on provisional minimum HA |
| Entity/device/area/floor/label registries retrieved where permitted | Passed as admin on HA 2026.11.1 | Restricted-user behaviour remains pending |
| Explicitly authorised test light controlled | Passed with limitation | HomeOS turned `light.hue_go_martin` on and HA confirmed; see off-command issue |
| Configuration saves and survives HA restart | Passed on HA 2026.11.1 | Repeat on provisional minimum HA |
| HACS packaging valid | Local structure check passes; hosted checks pending | HACS/action validation against repository and installation via custom repo |
| Standalone mock mode | Unit/UI tests pass; manual browser check pending | Automated checks and manual browser check |

## Task list

- [x] Establish repository layout and source-of-truth documentation.
- [x] Implement minimal config flow and unloadable panel registration.
- [x] Implement authenticated, namespaced WebSocket info/config commands.
- [x] Implement versioned, revision-checked Home Assistant storage.
- [x] Implement frontend adapters for injected Home Assistant and standalone mock mode.
- [x] Implement state/registry diagnostics and explicit test-light guard.
- [x] Add unit, integration, packaging, typecheck, lint, and build checks.
- [ ] Install on a non-production Home Assistant 2025.12.x test instance.
- [ ] Validate panel mount and authenticated connection in supported browsers.
- [ ] Validate registry calls under admin and restricted-user permissions.
- [ ] Obtain explicit permission and control a designated test light.
- [ ] Restart Home Assistant and prove saved configuration persists.
- [ ] Install through HACS custom repository flow and record outcome.
- [ ] Close or document every issue in `docs/ISSUES.md`.

## Local validation record — 2026-12-05

- `uv sync --all-groups`: passed with locked Home Assistant 2025.12.4 test matrix.
- `uv run ruff check custom_components tests`: passed.
- `uv run pytest -q`: 5 passed (config flow, versioned persistence, stale-revision rejection, schema rejection, manifest).
- `npm --prefix frontend run check`: passed (ESLint, strict TypeScript, 5 Vitest tests, mock build).
- `npm --prefix frontend run build:integration`: passed; compiled module generated.
- `./scripts/validate-package.sh`: passed; required artifacts/JSON present and credential-pattern guard clean.
- Production bundle inspection found no mock fixture entity IDs, confirming mock fixtures were tree-shaken from the integration artifact.

These results validate the local implementation only. They do not satisfy the real-instance, real-device, restart, browser, or hosted HACS gates above.

## Connected-instance record — 2026-12-05

- Home Assistant API connection: available and authenticated through the configured connector.
- Installation: Home Assistant OS 18.4, Core 2026.11.1, frontend 20261028.5, Supervisor 2026.12.0, Python 3.14.10, x86_64, Australia/Brisbane.
- Live light state retrieval: passed; available and unavailable entities were returned without issuing commands.
- Direct SSH: validated. The Advanced SSH add-on rejected the invalid local username `martinjsteven`; the host entry was corrected to `root`, and key-based non-interactive access now succeeds.
- HomeOS deployment/panel validation: ready to proceed through the validated SSH path.
- Real-light control: `Hue Go Joules` was explicitly authorised and tested; both HomeOS and native HA accepted `turn_on`, but HA continued to report `off`. A HomeOS `turn_off` command was then issued and the final confirmed state is `off`. The exit criterion remains open.

## Real-instance validation record — 2026-12-05

- Deployed the locally validated `custom_components/homeos` package to the previously empty integration path and passed `ha core check` before restart.
- HomeOS config flow appeared in the integration catalogue, required no credentials/token, and created one loaded entry (`homeos:FHFH`).
- The first panel load exposed `ReferenceError: process is not defined`; fixed the Vite integration build to replace `process.env.NODE_ENV`, reran all frontend checks, rebuilt, and redeployed the compiled asset.
- Corrected panel mounted as `HOME ASSISTANT` mode with authenticated status and HomeOS 0.1.0.
- Initial diagnostics returned 1,006 states, 1,417 entity registry entries, 156 devices, 17 areas, 0 floors, and 1 label.
- Saved the non-sensitive validation note at revision 1, verified it after browser reload, restarted Home Assistant Core, and verified the same note/revision again.
- HomeOS config entry is `loaded`; Home Assistant system log contains no HomeOS warnings or errors after restart.
- During post-restart startup, the panel reflected a reduced live state count and Home Assistant's integration-startup warning, providing evidence that it did not present the pre-restart snapshot as fully current.
- Entered the explicitly authorised `light.hue_go_joules` entity in the HomeOS panel. HomeOS required confirmation and reported only that the service was accepted; it did not falsely change the confirmed state from `off`.
- A native HA `light.turn_on` control test produced the same result: action success with the entity remaining `off`, including after a delay. No Hue warning/error was logged. HomeOS then issued confirmed `turn_off`; final HA state is `off`.
- The owner then explicitly authorised `light.hue_go_martin`, initially `on`. Native HA successfully changed it to `off`, proving the device was responsive. After changing the HomeOS service adapter to send the authenticated `call_service` WebSocket contract directly, HomeOS turned the device `on`; both the panel subscription and independent HA state confirmed `on`. The original state was restored.
- Two later HomeOS `turn_off` requests for `light.hue_go_martin` returned service acceptance but the confirmed state remained `on`. This asymmetric result is recorded as an outstanding issue and was not treated as success.

## Phase boundary

No Phase 1 design system, product shell, app implementation, discovery policy engine, home-screen editor, or production widget work is authorised while this gate is open.
