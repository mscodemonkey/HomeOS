# Phase 0 — Technical Validation status

Last updated: 2026-12-16 (Australia/Brisbane)

**Gate: PASSED — Phase 1 authorised on 2026-12-05.** Technical foundations were validated on real and isolated Home Assistant instances; the owner selected local deployment plus hosted HACS validation until launch preparation.

Latest reuse of the validated local deployment path: HomeOS 0.4.48 passed `ha core check` and restarted successfully on Home Assistant 2026.12.2. The secure endpoint returned HTTP 200 and the installed launcher bundle contained the touch-selection, copy-callout and tap-highlight safeguards; no entity command or configuration mutation was issued during validation.

## Exit criteria

| Criterion | Status | Required evidence |
|---|---|---|
| Repository and Python/frontend environments | Local and hosted checks pass | Complete |
| Minimal custom panel registers and opens | Passed on HA 2025.12.4 and 2026.11.1 | Complete |
| React mounts inside panel | Passed on HA 2025.12.4 and 2026.11.1 | Complete |
| Existing authenticated connection reused; no manual token | Passed on HA 2025.12.4 and 2026.11.1 | Complete |
| States retrieved | Passed on HA 2025.12.4 and 2026.11.1 | Complete |
| Entity/device/area/floor/label registries retrieved where permitted | Passed as admin and non-admin on HA 2026.11.1 | Complete |
| Explicitly authorised test light controlled | Passed with limitation | HomeOS turned `light.hue_go_martin` on and HA confirmed; see off-command issue |
| Configuration saves and survives HA restart | Passed on HA 2025.12.4 and 2026.11.1 | Complete |
| HACS packaging valid | Hosted HACS/action validation passes; owner selected local deployment until launch | Complete for Phase 0 |
| Standalone mock mode | Unit/UI tests and manual browser mount pass | Complete |

## Task list

- [x] Establish repository layout and source-of-truth documentation.
- [x] Implement minimal config flow and unloadable panel registration.
- [x] Implement authenticated, namespaced WebSocket info/config commands.
- [x] Implement versioned, revision-checked Home Assistant storage.
- [x] Implement frontend adapters for injected Home Assistant and standalone mock mode.
- [x] Implement state/registry diagnostics and explicit test-light guard.
- [x] Add unit, integration, packaging, typecheck, lint, and build checks.
- [x] Install on a non-production Home Assistant 2025.12.x test instance.
- [x] Validate panel mount and authenticated connection on the provisional minimum and current instances.
- [x] Validate registry calls under admin and restricted-user permissions.
- [x] Obtain explicit permission and control a designated test light.
- [x] Restart Home Assistant and prove saved configuration persists.
- [x] Validate HACS packaging in the hosted action; retain local deployment until launch per owner direction.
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
- A clean final re-test after the 0.1.1 deployment successfully turned `light.hue_go_martin` off through HomeOS. The panel subscription and an independent HA query both confirmed `off`. HomeOS then restored the original `on` state, again independently confirmed. This supersedes the two earlier failed attempts and closes the service-control gate.

## Minimum-version validation record — 2026-12-05

- Started an isolated Home Assistant Core 2025.12.4 container on local port 18123 with a disposable configuration and user; no household configuration or credentials were reused.
- Completed onboarding, created and loaded the HomeOS config entry, and opened the panel through Home Assistant authentication without a manually supplied token.
- The React panel mounted in `HOME ASSISTANT` mode and reported 17 states, 18 entity registry entries, 2 devices, 3 areas, 0 floors, and 0 labels.
- Saved the non-sensitive persistence probe at revision 1, restarted the container, reloaded the panel, and verified the exact note remained present with the next action labelled revision 2.
- The provisional minimum `2025.12.0` remains conservative relative to the validated patch release `2025.12.4`; no compatibility defect was observed.

## Hosted repository validation record — 2026-12-05

- GitHub repository created at `mscodemonkey/HomeOS`; `main` is pushed and both workflows executed.
- Python and frontend CI jobs passed on the first hosted run. Hassfest identified a missing config-entry-only schema declaration and `http` dependency; HACS identified the icon location and missing repository topic.
- Corrected the schema, dependency, canonical repository URLs, and integration-local brand icon; added the required `integration`, `home-assistant`, and `hacs` repository topics.
- Hassfest passed. The corrected CI run passed Python, frontend, and all 10 HACS validation checks. Remaining warnings are advisory: the provisional integration has no category and upstream actions still target deprecated Node 20 runtimes.

## Restricted-user validation record — 2026-12-05

- Created the dedicated non-admin `HomeOS Phase 0 Test` account with the standard `Users` group and authenticated a fresh browser session through Home Assistant.
- HomeOS mounted without a manual token and returned the permission-visible household snapshot: 1,006 states, 1,417 entities, 156 devices, 17 areas, 0 floors, and 1 label.
- The test exposed that the Phase 0 configuration-update command lacked the specification's required admin/ownership enforcement. Version 0.1.1 now rejects non-admin updates in the backend and renders the shared persistence probe read-only for non-admin users.
- Added backend regression tests for allowed admin and denied non-admin writes; the full suite now passes with 8 Python and 7 frontend tests.
- Redeployed 0.1.1, passed `ha core check`, restarted Core, and verified live that the non-admin panel remained authenticated with registry access while its configuration textarea and save action were disabled with an explicit administrator requirement.
- Manually opened the standalone browser build at 0.1.1 and confirmed it identifies itself as `STANDALONE MOCK`, unauthenticated, with fixture-only states and registries.

## Phase boundary

## Ongoing real-instance compatibility record — 2026-12-16

- HomeOS 0.4.21 loaded through the existing authenticated panel on the real Home Assistant instance after `ha core check` and Core restart.
- The panel read five real climate entities, HA area assignments, availability, HVAC activity, Celsius units and current/target temperatures without a manual token. No climate service was called during this validation.
- The launcher rendered Lights as a labelled home-screen app at grid row 1, column 1 and did not include it in the dock, confirming the responsive layout fix on the live panel.
- HomeOS 0.4.22 subsequently passed the same authenticated-panel path after `ha core check` and restart; a mobile-width live check confirmed the SDK-owned fixed dialog/backdrop presentation used by Climate.
- HomeOS 0.4.23 passed `ha core check`, restart and authenticated mobile-width rendering with real Climate ranges and HVAC mode metadata. This validation was read-only.
- HomeOS 0.4.24 passed `ha core check`, restart and read-only live validation of the draggable Climate control semantics, separate power switch and HA-provided non-Off mode buttons.
- Live HA developer-state inspection confirmed `climate.bedroom_aircon` currently advertises `min_temp: 8`, `max_temp: 30` and a 1°C step. The owner identified this as a Gree integration metadata issue and will correct it there; HomeOS does not add an entity-specific assumption.
- On 2026-12-16 the owner corrected the Gree integration; the live HomeOS slider automatically changed to the newly advertised 16–30°C range with 1°C steps, confirming capability metadata remains authoritative.


Phase 1 design-system and shell work is authorised. Discovery policy, home-screen editing, widgets, and production app functionality remain gated to their later phases.

## Secure-endpoint validation session — 2026-12-06

- Confirmed `https://haos.fd.thestevens.au` serves the household Home Assistant instance over HTTPS and used it for the administrator-only Phase 2 persistence session.
- Reconfirmed the injected authenticated Home Assistant connection, admin enforcement, panel registration, versioned storage, Core restart recovery and cache-busted frontend loading on Home Assistant 2026.11.1.
- Direct local HTTP remains useful for network diagnostics, but secure-context browser validation now uses the HTTPS hostname.
- Installed GitHub CLI 2.106.1 on the development machine at the owner's direction and authenticated it as `mscodemonkey`; private hosted workflow results are now directly inspectable.
- Reused the secure endpoint for HomeOS 0.3.1 Phase 3 validation. The authenticated schema-backed home screen saved revision 8 and reloaded successfully both before and after a Home Assistant Core restart, reconfirming panel authentication, versioned storage and restart recovery.
- Reused the secure endpoint for HomeOS 0.3.4 pointer-editing validation. A dragged layout saved, reloaded and survived Core restart; a corrected canonical row-geometry probe was independently inspected in Home Assistant storage before the recommended layout was restored at revision 13.
- Reused the secure endpoint for HomeOS 0.3.5 page-management validation. A renamed second page and moved Sensors launcher survived reload and Core restart at revision 14; deleting the page non-destructively returned Sensors to Home and the clean layout saved as revision 15.
- Reused the secure endpoint for HomeOS 0.3.6 folder validation. Folder membership, order and naming survived reload and Core restart at revision 16; deletion restored the original stable launchers and the clean layout saved as revision 17.
- Reused the secure endpoint for HomeOS 0.3.7 widget-foundation validation. Two independent Clock widgets, including distinct configuration and size, survived reload and Core restart at revision 18; selective removal left the intended instance at revision 19 and the clean widget-free layout was restored at revision 20.
- Reused the secure endpoint for HomeOS 0.3.8 entity-widget validation. Real Battery and Sensor bindings rendered Home Assistant-provided values and units, persisted distinct configuration through reload and Core restart at revision 21, exposed the sensor's temporary post-restart Unknown state, and were removed to restore the clean layout at revision 22.
- Reused the secure endpoint for HomeOS 0.3.9 production-style validation. After correcting custom-panel CSS delivery and restarting Core, the owner's persisted 2 × 2 Clock at revision 23 visibly rendered with its glass surface, border, spacing and centred content; no configuration was changed during the visual check.
- Reused the secure endpoint for HomeOS 0.4.1 launcher validation on Home Assistant 2026.12.2. The first 0.4.0 deployment exposed a browser module-cache collision after an outdated bundle was briefly served under the new version URL; 0.4.1 supplied a fresh cache key. After `ha core check` and restart, the authenticated panel loaded the card-free launcher, icon badges, normal Settings and Devices apps, favourites-only dock and preserved Clock widget. The normalised layout saved at revision 26 and survived reload. Long press entered edit mode, Settings and Devices navigation worked, Control Centre opened, and the 390 × 844 view remained usable.
- Added a temporary Light widget bound to `light.hue_go_martin` and saved it at revision 27. HomeOS confirmed the original off state, turned the light on, observed the live state/badge update, and turned it back off. After a Core restart the widget and binding reloaded first as explicitly Unavailable during integration restoration and then recovered to Off with enabled controls. The temporary widget was removed and the owner's launcher plus Clock layout saved cleanly at revision 28.
- Reused the secure endpoint for the first Phase 4 app validation on HomeOS 0.4.2. After `ha core check` and restart, the Lights launcher opened an authenticated 31-entity production view grouped from live Home Assistant area/device registry metadata. Startup entities rendered disabled Unavailable states rather than stale controls, then available entities recovered through the existing subscription without a page refresh. No device command or configuration change was made in this session.
- Reused the secure endpoint for HomeOS 0.4.3 detail validation. Hue Go Martin exposed live brightness, colour-temperature, RGB and integration-supplied effects, while Office Big Light correctly exposed only on/off. Startup recovery again moved controls from disabled Unavailable to their confirmed live states without refresh. The session identified and corrected a 50 K range-step display mismatch before release; no light command was sent.
- Reused the secure endpoint for HomeOS 0.4.5 light-pill and wallpaper validation on Home Assistant 2026.12.2. The authenticated panel loaded all four locally served Alpine assets: light and dark landscape at the desktop viewport and their independently composed portrait counterparts at 390 × 844. The Lights app recovered from explicit No response startup states to 10 confirmed-on entities without refresh, rendered Home Assistant icons and brightness/on/off status, and exposed neither capability chips nor Details buttons. A 700 ms press on Hue Go Martin opened its brightness, temperature, RGB and effects sheet without actuating the light. Theme was restored to System and the temporary viewport override was removed.
- Reused the secure endpoint for HomeOS 0.4.6 confirmed-state feedback validation. The yellow Lights launcher rendered with Home Assistant's `mdi:lightbulb` glyph. Hue Go Martin entered `aria-busy` with the outward echo class immediately after activation, disabled repeat clicks, and cleared feedback only when the live subscription confirmed off. An initial restore request was not confirmed and correctly did not report success; a retry restored the light to its original on state at 35%, which remained stable after an additional three-second check. No visible `Command sent` diagnostic appeared.
- Reused the secure endpoint for HomeOS 0.4.9 direct-control validation. Hue Go Martin's brightness slider changed locally without a service call, committed at keyboard interaction completion, disabled and pulsed its brightness glyph, then cleared only when the subscribed value confirmed 35%; the light remained restored to its original on/35% state. The final visual pass confirmed no Apply buttons, distinct capability glyphs, warm colour presets, a corrected circular rainbow custom picker, and a single refractive liquid-glass overlay without redundant control pills. No additional device command was issued during the final 0.4.9 visual inspection.
- Reused the secure endpoint for HomeOS 0.4.10 visual validation after `ha core check` and restart. The detail sheet retained its single-surface blur, saturation and depth while the perimeter opacity dropped from 32% to 14% and its primary inset highlight from 52% to 24%, visibly reducing the outlined-card effect in the live dark theme. Capability controls and the corrected colour wheel remained intact; no device command was issued.
- Reused the secure endpoint for HomeOS 0.4.11 dark-state validation after two successful `ha core check` and restart cycles. The final single-bundle deployment rendered unavailable lights with a muted `mdi:lightbulb-outline`, no exclamation badge, a 7% white icon-container hairline, translucent off pills and a softened app-route wallpaper. The first visual pass caught and corrected an extracted-CSS packaging regression before release. No device command or configuration change was made.
- Reused the secure endpoint for HomeOS 0.4.12 capability-pulse validation after `ha core check` and restart. All four Hue Go Martin capability rows computed `overflow: visible`, and the live detail sheet showed the complete outward ring with clearance on its left edge. No light value or configuration was changed.
- Reused the secure endpoint for HomeOS 0.4.13 confirmation and detail-control validation after `ha core check` and restart. The deployed app reported 9px/92% app-route wallpaper filtering and a custom Effect chevron inset 24px. Hue Go Martin began off; its new detail power switch turned it on, cleared pending feedback on the subscribed state, and restored it to off, independently visible in the switch state. The fresh `get_states` timeout reconciliation is covered by adapter and missed-subscription regression tests.
- Reused the secure endpoint for HomeOS 0.4.15 startup-state validation after `ha core check` and restart. During Core restoration, 29 of 31 lights rendered as busy, disabled `Connecting…` states with the connecting pulse and none rendered as No response. After the bounded recovery window, Connecting reached zero; 21 lights had live on/off/brightness states and the 10 unresolved entities—including Spotlight (experimental)—settled to No response. The fresh 0.4.15 key superseded an intermediate cached 0.4.14 module.
- Reused the secure endpoint for corrected HomeOS 0.4.16 recovery validation after `ha core check` and restart. Samples at 0, 12 and 24 seconds remained at 29 Connecting/0 No response while Home Assistant restored integrations; at 36 seconds the snapshot settled directly to 0 Connecting/10 No response/21 live states. Removing the artificial cutoff eliminated the transient all-device No response frame reported in 0.4.15.
- Reused the secure endpoint for HomeOS 0.4.17 startup-copy validation after `ha core check` and restart. The live recovery snapshot rendered 29 `Starting up…` states, zero No response states, and exposed the expected busy, disabled and connecting-pulse semantics. This wording describes the Home Assistant-wide restoration more accurately than per-device Connecting.
- Reused the secure endpoint for HomeOS 0.4.18 app-framework validation after `ha core check` and restart. Lights was discovered from its app-owned manifest and opened through the generic lazy `AppHost`; its heading, Home navigation and shared Manage devices path rendered correctly without a Lights import or route in the shell. No device command or configuration change was made.
- Reused the secure endpoint for HomeOS 0.4.19 icon-manifest validation after `ha core check` and restart. The discovered Lights manifest produced the live launcher gradient `rgb(255, 212, 59) → rgb(255, 159, 10)`, cream foreground and manifest-owned shadow, then opened successfully through the generic host. No app-specific icon CSS, device command or configuration change was involved.
