# Outstanding issues

## Phase 0 blockers

1. Test instances and authorised lights are now available. Real-instance and isolated-minimum validation are recorded in `docs/PHASE_0_STATUS.md`; HACS installation and restricted-user testing remain open.
2. Home Assistant does not document frontend panel internals as a stable public extension contract. The integration isolates panel registration and the injected `hass` object behind adapters, but compatibility must be tested on the selected minimum and current HA releases.
3. Registry WebSocket commands are authenticated but may be permission-limited. Phase 0 must establish expected behaviour for non-admin users rather than assuming all metadata is available.
4. Home Assistant 2025.12.4 passed panel, authentication, registry, persistence, and restart validation. The declared `2025.12.0` floor remains provisional because patch-zero itself was not executed.
5. Product name and licence conflict checks remain pre-release work; MIT is implemented only as the proposed licence in the specification.
6. The 2025.12.4 test dependency graph otherwise selects LiteLLM 1.95.0, whose source build requires a newer Rust compiler on this development host. The dev environment pins compatible LiteLLM 1.90.7; CI and real HA packaging must confirm this test-only constraint has no unintended impact. The integration itself has no runtime Python requirements.
7. A provisional original 256×256 HACS icon exists for technical packaging validation. It is not approved final product branding and must be reviewed or replaced before publication.
8. Real-instance admin validation passes on Home Assistant 2026.11.1, but restricted-user registry behaviour and the provisional minimum 2025.12.x compatibility run remain outstanding.
9. The authorised `light.hue_go_joules` test target did not transition to `on` after either HomeOS or native Home Assistant accepted `light.turn_on`. It remained `off`, with no Hue log error; this appears device-specific and should be investigated separately.
10. HomeOS successfully turned the responsive `light.hue_go_martin` on through the authenticated WebSocket service path, with independent state confirmation. However, two HomeOS `turn_off` requests were accepted without a confirmed transition while native HA `turn_off` worked. Investigate the asymmetric command result before treating the service adapter as generally complete.
11. The first hosted hassfest/HACS run failed on explicit schema/dependency declarations, integration-local icon placement, and the missing `integration` repository topic. Code/package fixes are prepared; repository metadata and a clean rerun remain pending.

## Decision needed after validation

- Whether the panel should remain a custom integration panel or use a different supported presentation mechanism if real-instance testing exposes unacceptable frontend coupling.
