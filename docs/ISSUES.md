# Outstanding issues

## Phase 0 blockers

1. Real-instance, isolated-minimum, restricted-user, and hosted HACS packaging validation are recorded in `docs/PHASE_0_STATUS.md`. The owner selected local deployment rather than HACS installation until launch preparation.
2. Home Assistant does not document frontend panel internals as a stable public extension contract. The integration isolates panel registration and the injected `hass` object behind adapters, but compatibility must be tested on the selected minimum and current HA releases.
3. A standard non-admin user could retrieve the available state and all five tested registries. Configuration writes are now independently admin-enforced by the HomeOS backend; future profile writes must add ownership checks as required by the specification.
4. Home Assistant 2025.12.4 passed panel, authentication, registry, persistence, and restart validation. The declared `2025.12.0` floor remains provisional because patch-zero itself was not executed.
5. Product name and licence conflict checks remain pre-release work; MIT is implemented only as the proposed licence in the specification.
6. The 2025.12.4 test dependency graph otherwise selects LiteLLM 1.95.0, whose source build requires a newer Rust compiler on this development host. The dev environment pins compatible LiteLLM 1.90.7; CI and real HA packaging must confirm this test-only constraint has no unintended impact. The integration itself has no runtime Python requirements.
7. A provisional original 256×256 HACS icon exists for technical packaging validation. It is not approved final product branding and must be reviewed or replaced before publication.
8. Real-instance admin/non-admin validation passes on Home Assistant 2026.11.1, and isolated validation passes on Home Assistant 2025.12.4. The exact 2025.12.0 patch-zero floor was not executed.
9. The authorised `light.hue_go_joules` test target did not transition to `on` after either HomeOS or native Home Assistant accepted `light.turn_on`. It remained `off`, with no Hue log error; this appears device-specific and should be investigated separately.
10. Resolved for Phase 0: a clean 0.1.1 re-test successfully turned `light.hue_go_martin` off and back on through HomeOS, with the panel subscription and independent HA queries agreeing after both commands. The earlier asymmetric attempts remain historical evidence but are no longer reproducible.
11. The first hosted hassfest/HACS findings were corrected and the rerun passed. Advisory warnings remain for the missing optional integration category and upstream actions' deprecated Node 20 runtimes.

## Decision needed after validation

- Whether the panel should remain a custom integration panel or use a different supported presentation mechanism if real-instance testing exposes unacceptable frontend coupling.

## Phase 2 follow-up

- No Phase 2 exit blocker remains. HomeOS 0.2.11 passed live administrator save, reload, Core-restart, virtual-group lifecycle and adjacent-order persistence validation on 2026-12-06.
- The Vite `inlineDynamicImports` deprecation warning is build-tool maintenance work; current mock and integration builds pass and produce a single panel module as intended.

## App SDK follow-up

- Climate proved build-time discovery, manifest-owned icon identity, shared entity collection and confirmed actions. Badge providers, app settings contributions, deep links, service permission declarations, shared search/favourites/history/group-action primitives, and migration of legacy Lights internals remain SDK work. See `docs/APP_SDK.md` and ADR 0022.
- Runtime installation of arbitrary third-party apps remains intentionally unsupported until signing, compatibility, upgrade, permissions and sandbox policies are designed and approved.
