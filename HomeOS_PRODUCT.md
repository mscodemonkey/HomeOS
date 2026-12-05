# HomeOS --- Product specification and agent build plan

Working name: HomeOS. Platform: Home Assistant. Distribution: HACS custom integration. Proposed licence: MIT. Local-first, mobile, tablet, desktop and wall display support.

## 1. Vision and principles

Build an iOS-inspired home operating interface, not another Lovelace theme. Home Assistant supplies device integrations, state and automation; HomeOS supplies the experience. Zero configuration required, complete optional customisation. No YAML for ordinary users. Every discovered entity can be included, excluded, renamed, reordered and regrouped without modifying HA configuration. Support independent household and display layouts. No cloud dependency. Installation/removal must leave existing dashboards and entities intact.

Target users: enthusiasts, nontechnical household members, new HA users, wall panel users and extension developers.

## 2. Product structure and design

Application shell contains home screen, dedicated apps, Control Centre, global search and settings. Shared services handle discovery, capabilities, state, service calls, configuration and registries.

Use original iOS-inspired Liquid Glass styling, not proprietary Apple assets. Translucent surfaces, background blur, subtle edge highlights, rounded icons, consistent spacing, readable typography, light/dark/system modes and wallpapers. Central tokens: 4px spacing base, 16px standard spacing, 24px card/widget radius, icon radius 22%, 44px minimum touch targets, 220ms transitions, 20px blur, system fonts. Full Glass, Reduced Glass and opaque Performance modes. Respect reduced motion, keyboard navigation, visible focus, accessible labels and WCAG 2.2 AA contrast. Never rely on colour alone.

## 3. Home screen

Responsive grid of apps, folders and interactive widgets; multiple pages, configurable dock, wallpapers, icon sizes and optional labels. Default apps: Lights, Climate, Switches, Sensors, Scenes, Security, Cameras, Access, Blinds, Energy, Media, Automations, Settings; hide apps without compatible entities by default but keep them in gallery. Live badges (lights on, unlocked doors, alerts, running climate units, camera events where supported); global/per-app badge settings.

Long press empty space or explicit Edit button enters edit mode. Drag items, move between pages, create/rename/delete folders, add/remove apps and widgets, resize widgets, configure dock, save/cancel/undo, restore defaults. Removing a launcher must not uninstall an app or delete its configuration. Provide accessible non-drag alternatives. Prevent collisions and preserve relative arrangement across orientations.

## 4. Widgets

Logical sizes 1x1, 2x1, 2x2, 4x2, responsive to display. Gallery previews. Multiple independent instances of same type. Live updates and direct interaction. Configurable name, entity/group, supported size, icon, colour, display options, tap and long-press actions, app/detail navigation.

Catalogue: light toggle/brightness, light group, climate, temperature, humidity, battery, solar, energy flow, camera snapshot/live, security, door/lock, media, scene, automation, weather, clock, generic entity. Initial widgets: light, climate, sensor, battery, scene, clock, generic entity. Handle loading/unavailable/error; release resources on removal.

## 5. Discovery and device management (release blocker)

Discover permitted states, entity/device registries, areas, floors, labels, domains, device classes, supported features and availability using supported HA APIs. Respect registry visibility and permissions. Distinguish physical devices from individual entities: a plug may expose switch, power, energy and voltage; do not incorrectly merge controls.

Each app independently supports automatic (compatible entities except exclusions), manual (explicit selections only), rules (area/floor/label/domain/device class/capability). Explicit exclusions override inclusions and rules. Preview rule results before save. Initial discovery automatic. New-device policy: auto include, ask, or keep excluded until added; never reset overrides. Define first-run discovery separately from subsequent new-device policy. Make newly discovered entities identifiable.

Shared management screen: searchable list, All/Included/Excluded filters, area/floor/label/capability filters, bulk include/exclude including filtered results, custom name/icon, group assignment, ordering, unavailable filtering, entity ID inspection, reset individual overrides. Excluded entities always remain recoverable. Preserve overrides on re-inclusion. No changes to HA registry. Clarify exclusions across app-linked widgets/search/group controls: default to excluding from normal app surfaces and group actions; show explicit warning for existing independently configured widgets rather than silently deleting them.

## 6. Virtual groups

Area, floor, label, manual custom, rule-based and favourites groups. Independent of HA areas. Create/rename/reorder/hide/collapse/delete groups; icons, layouts, membership, collective controls. Entity can belong to multiple groups with consistent live state. Removing membership does not exclude entity or affect other groups. Examples: Downstairs, Evening lighting, Outdoor, Christmas, Everything except bedrooms. Support ungrouped entities. Group commands deduplicate targets, filter by capability and report partial failures. Shared power, brightness, colour, temperature, cover operations where supported; never switch unrelated devices for a brightness command.

## 7. Applications

All apps share navigation, device management, capability resolution, settings, group controls and reusable components. No independent authentication or HA connections.

### Lights (MVP)

Room/custom group layout, count on, individual/group toggles, brightness, colour temperature, RGB, effects, scenes, favourites, search, detail via long press or button. Only expose supported controls based on colour modes/features. Basic on/off lights have no brightness/colour controls.

### Climate (MVP)

Current/target temperature and ranges, heating/cooling modes, fan/swing/presets, humidity where supported, zones, availability, favourites, history. Large temperature dial with accessible +/- controls. Use actual entity min/max/step and HA temperature units. Fan entities supported where appropriate.

### Switches (MVP)

Switch and input_boolean controls, state, groups, favourites and detail. Do not assume every switch is a light.

### Sensors (MVP)

Environment, air quality, motion/presence, openings, power, batteries, water, network, system and custom categories. Current value/unit, last update, availability, history charts, visual warning thresholds (presentation only).

### Scenes (MVP)

Activate scenes, group, favourite and add to widgets/Control Centre.

### Energy (advanced)

Live solar, household consumption, battery charge/discharge and SOC, grid import/export, daily/weekly/monthly/yearly statistics, appliance consumption, optional costs, multiple inverters/batteries. Use HA energy configuration where accessible; visual mapping wizard for inconsistent integrations, unit conversion and configurable flow direction. Do not invent readings or infer missing flows without clear indication.

### Cameras and Security (advanced)

Separate apps with shared components. Cameras: configurable grid, snapshots/live streams, fullscreen, groups/favourites, event timeline, recordings and PTZ only where supported, availability. Stop streams when hidden unless explicitly configured; avoid waking battery cameras continuously. Security: alarm status/arm/disarm, open doors/windows, motion, locks, event history, zones, camera links. Optional Eufy Mega Security adapter for NVR layouts, events and playback; standard entities first, no mandatory Eufy dependency. Provider interface for other integrations.

### Access (advanced)

Locks, garages, gates, opening sensors and supported intercoms. Confirmation for sensitive actions, honour PINs and HA permissions; never bypass security.

### Blinds (advanced)

Open/close/stop, position, tilt, groups, favourite positions, availability and appropriate cover device classes.

### Media (advanced)

Now playing, artwork, play/pause, previous/next, volume/mute, source selection, browsing and speaker grouping where supported.

### Automations (advanced)

View, enable/disable, manually trigger, run scripts, groups/favourites/widgets. Automation authoring outside initial scope; link to native editor.

### Later apps

Appliances (vacuum, water heater and others), weather, community apps.

## 8. Control Centre and search

Control Centre accessible from persistent button anywhere, optional gestures. Custom controls, sizes, drag arrangement, entities/groups/scenes/scripts, live sensor values, brightness/volume sliders, app navigation, per-profile layout. Sensitive operations use confirmation and confirmed state. Gestures supplement visible controls.

Spotlight-style global search across apps, entities, groups, scenes, scripts, automations and settings. Direct common actions. Respect active profile and inclusion rules; separate management search includes excluded entities.

## 9. Profiles and responsive layout

Authenticated HA user profiles: home pages, app visibility, inclusion, groups, widgets, wallpaper, theme, Control Centre and favourites. Display-specific layouts for phone/tablet/wall/desktop/bedside. Manual display assignment and responsive defaults. Duplicate profiles/layouts; admin can publish shared templates, personal copies independent. Profiles are presentation preferences, not permission boundaries. Model profiles from early configuration phase even if management UI arrives later.

Breakpoints proposed: \<600px mobile (4 columns), 600--1023 tablet (6 columns), 1024--1439 desktop (sidebar/multicolumn), 1440+ expanded. Override columns. Wall mode full screen, simplified navigation and supported dimming; do not promise OS-level brightness control without validation.

## 10. Architecture

Proposed stack: TypeScript, React, Vite, CSS custom properties/modules, Zustand, home-assistant-js-websocket where appropriate, dnd-kit, Lucide/MDI, lazy-loaded Apache ECharts, Zod, Vitest, Testing Library, Playwright, Python integration, GitHub Actions. Lit is a viable alternative. Validate panel mounting and authenticated connection before committing. Use supported HA APIs and document minimum supported HA version.

Custom integration registers dedicated sidebar panel, serves compiled frontend, persists configuration, registers authenticated namespaced WebSocket commands, exposes version, migrates config, unloads resources. Reuse existing authenticated HA connection where supported; no manual long-lived tokens for normal installation.

Central state: entity states, registry metadata, active profile/display, app/widget/group config, connection and pending operations. Subscribe narrowly to avoid whole-screen rerenders. Initial snapshot plus live subscriptions; reconnect and refresh; distinguish unavailable entity from disconnected session; polling only where necessary. Central service adapter validates commands, handles errors and duplicate submissions. Optimistic feedback only for reversible actions; reconcile with confirmed state. Sensitive actions require confirmed state. Never queue offline commands for later execution.

``` ts
interface ServiceRequest {
  domain: string;
  service: string;
  target?: { entity_id?: string | string[]; device_id?: string | string[]; area_id?: string | string[] };
  data?: Record<string, unknown>;
}
interface ServiceResult { success: boolean; error?: string }
interface HomeAssistantAdapter {
  callService(request: ServiceRequest): Promise<ServiceResult>;
  getEntity(entityId: string): EntityState | undefined;
  subscribe(entityId: string, callback: (state: EntityState) => void): () => void;
}
```

Types above are proposed contracts; define EntityState and supporting types in implementation. A successful service call is not necessarily proof of physical device state.

## 11. Repository

``` text
homeos/
  custom_components/homeos/
    __init__.py
    manifest.json
    config_flow.py
    const.py
    panel.py
    websocket.py
    storage.py
    migrations.py
    translations/
    frontend/dist/
  frontend/
    src/
      shell/
      core/{connection,discovery,capabilities,configuration,services,state}/
      apps/{lights,climate,switches,sensors,scenes,cameras,security,energy,settings}/
      widgets/
      components/
      home-screen/
      control-centre/
      profiles/
      search/
      themes/
      providers/
      types/
      mock/
    public/
    tests/
    package.json
    vite.config.ts
  tests/{integration,e2e}/
  docs/{PRODUCT.md,ARCHITECTURE.md,DESIGN_SYSTEM.md,APP_SDK.md,WIDGET_SDK.md,DEVELOPMENT.md,decisions/}
  .github/workflows/
  hacs.json
  AGENTS.md
  README.md
  CHANGELOG.md
  LICENSE
```

## 12. Configuration model

Server-side HA storage, versioned schemas, stable IDs, validated writes, migrations, import/export, duplication, defaults, recovery and revision conflict detection. Local storage only for temporary preferences/cache/display identification. Objects: installation, profile, display, app config, entity overrides, groups, widget instances, home pages, Control Centre, theme. Use stable registry references alongside entity IDs where available; preserve renamed entities; missing entities remain identifiable and replaceable.

``` json
{
  "schemaVersion": 1,
  "profileId": "default",
  "appearance": {"mode":"system","glassQuality":"full","wallpaper":"default-blue"},
  "apps": {"lights": {
    "visible":true,"inclusionMode":"automatic","newDevicePolicy":"ask",
    "excludedEntities":["light.christmas_tree"],
    "entityOverrides":{"light.kitchen_ceiling":{"displayName":"Ceiling lights","icon":"lightbulb","favourite":true}},
    "groups":[
      {"id":"downstairs","name":"Downstairs","type":"manual","entities":["light.kitchen_ceiling","light.sofa_lamp"],"collectiveControls":true},
      {"id":"evening","name":"Evening lighting","type":"manual","entities":["light.sofa_lamp","light.kitchen_strip"],"collectiveControls":true}
    ]
  }},
  "homeScreen":{"pages":[{"id":"main","items":[
    {"id":"climate-widget-1","type":"widget","widgetType":"climate","position":{"x":0,"y":0,"width":2,"height":1},"configuration":{"entityId":"climate.living_room"}},
    {"id":"lights-app","type":"app","appId":"lights","position":{"x":0,"y":1,"width":1,"height":1}}
  ]}]}
}
```

Example internal format, not user-edited YAML/JSON. Extend with rule definitions, manual inclusions, revisions and display layouts.

## 13. App and widget SDKs

Built-in trusted apps initially. App registry definition: id, name, description, icon, version, supportedDomains, supportsEntity predicate, defaultConfiguration, optional getBadge, React component, optional settings component and widgets. App context provides discovery, states, services, configuration, groups, navigation, theme, notifications, confirmations and history. Lifecycle: register, discover, load config, resolve rules, render, subscribe, release resources on close.

Widget registry definition: id, name, description, icon, supportedSizes (width/height), defaultConfiguration, configurationSchema, component, optional configurationComponent. Context supplies state and service adapter. Handle all declared sizes and loading/error/unavailable states, accessible name, configuration updates and cleanup. External executable apps deferred until trust, compatibility and permissions design is reviewed; arbitrary JS in an authenticated HA session is dangerous.

## 14. Shared components

GlassSurface, AppIcon, WidgetContainer, DeviceCard, EntityPicker, GroupPicker, GroupSection, ToggleControl, BrightnessSlider, TemperatureControl, ColourPicker, StateBadge, ConfirmationDialog, BottomSheet, NavigationHeader, EmptyState, ErrorState, ConnectionBanner, EditToolbar, HistoryChart, SettingsList, SearchBar. Compose rather than duplicate.

## 15. Configuration API

Proposed authenticated HomeOS WebSocket commands (not existing HA APIs): homeos/info, homeos/config/get, homeos/config/update, homeos/config/export, homeos/config/import, homeos/profiles/list, homeos/profiles/create, homeos/profiles/update, homeos/profiles/delete, homeos/profiles/duplicate, homeos/displays/list, homeos/displays/update, homeos/config/subscribe. Validate schemas, ownership/admin permissions and revision on writes. Use native HA service APIs for device commands.

## 16. Security and resilience

Reuse HA authentication/permissions; no tokens in URLs or HomeOS config. Validate backend requests and imports, sanitize names, prevent unsafe HTML, restrict wallpaper file type/size, no arbitrary imported code, no external device data or telemetry by default. Do not claim stronger permissions than HA. Unavailable entities disable controls; deleted entities offer replacement; service failures reconcile state; disconnected sessions show stale-data warning and disable commands; reconnect refreshes subscriptions; invalid configuration recovers without silent loss; app/widget failures isolated; unsupported controls hidden/disabled. No silent offline command queue.

## 17. First run

Install HACS package, restart if required, add integration, discover entities, generate relevant apps and recommended widgets, open ready-to-use home screen. Optional customisation at any time; no mandatory device-by-device wizard. Energy mapping optional when needed.

## 18. Development roadmap and phase gates

Indicative sequential estimates, not commitments. Do not build all apps simultaneously.

### Phase 0 --- technical validation (1 week)

Repository, Python/frontend dev environments, minimal custom panel, React mounting, authenticated connection, state and registry retrieval, control a real test light with explicit permission, save/reload configuration, validate HACS packaging, standalone mock mode. Exit: installed on test HA, panel opens, real light controlled, configuration persists without manual token. Report blockers and do not proceed until validated.

### Phase 1 --- design system and shell (2 weeks)

Tokens, glass surfaces, themes, reduced motion, responsive navigation, registry, transitions, settings shell, error boundaries, mock fixtures. Exit: navigable responsive mock interface.

### Phase 2 --- discovery and configuration (2 weeks)

Discovery, capability resolver, entity picker, automatic/manual/rule inclusion, exclusions, virtual groups, overrides, persistence, validation/migrations, new-device policy. Exit: real entities can be included/excluded/renamed/reordered/regrouped entirely in UI. Release blocker.

### Phase 3 --- home screen and widgets (3 weeks)

Grid, launcher, pages, folders, dock, edit mode, drag/drop, widget registry/gallery/resizing, wallpaper, badges, Control Centre, initial widget set. Exit: complete customisation survives reload.

### Phase 4 --- core apps (3 weeks)

Lights, Climate, Switches, Sensors, Scenes, search, details, history, group controls. Exit: real HA control, capability-aware UI, shared management.

### Phase 5 --- MVP release (2 weeks)

HACS package, migration tests, performance, mobile/tablet/accessibility/security tests, installation/user docs, screenshots, issue templates, release automation. Exit: independent user can install without developer assistance.

### Phase 6 --- advanced apps (4 weeks)

Cameras, Security, Access, Blinds, Energy, Media, Automations, advanced widgets, optional Eufy adapter. Exit: independent operation, integration-specific capability handling, no regressions.

### Phase 7 --- profiles and extensions (3 weeks)

User/display profiles, templates, import/export, wall panel settings, SDK docs, security-reviewed extension architecture. Configuration must accommodate profiles from Phase 2.

MVP excludes external executable apps, native mobile apps, cloud sync, automation authoring, AI assistant, advanced NVR playback, full energy analytics, Apple Watch, marketplace.

## 19. Acceptance criteria

Convert to automated tests where practical. Each scenario must pass before relevant feature is complete.

1.  First install: given supported HA, when opened first time, discover compatible entities, show relevant apps and control devices without YAML.
2.  Exclusion: exclude light; absent from normal app, present in excluded filter, underlying HA unchanged.
3.  Restore: reinclude excluded light; restore display overrides.
4.  Manual mode: new light absent until selected.
5.  Rules: matching area entity appears unless explicitly excluded.
6.  Multiple groups: state changes in either group reflected in both.
7.  Independent grouping: assigning custom group does not change HA area.
8.  Remove membership: other memberships and app inclusion unaffected.
9.  Layout persistence: arrangement survives reload and HA restart.
10. Widget instances: living room and bedroom climate widgets independently configured.
11. Capabilities: on/off-only light has no brightness or colour controls.
12. External state: physical switch/automation/other dashboard changes appear without refresh.
13. Reconnect: refresh state and restore subscriptions after interruption.
14. Failure: rejected service shows error and no false successful state.
15. Responsive: orientation/size changes never overlap items.
16. Profile isolation: one user's edits do not alter another's config.
17. Sensitive operation: configured unlock confirmation precedes service call.
18. Rename: stable registry reference resolves renamed entity or offers replacement.
19. Upgrade: migration preserves layouts, exclusions and groups.
20. Uninstall: remove panel/runtime resources; existing HA dashboards/devices/entities/automations unaffected.

## 20. Performance and testing

Proposed targets: initial usable screen within 3s on typical LAN, cached navigation 250ms, local feedback 100ms, render within 200ms of state receipt, 60fps capable devices, test 2,000 entities, core bundle under 500KB compressed excluding lazy apps, no initial camera streams unless visible/configured. Benchmark lower-powered tablets. Lazy load, memoise selectors, virtualise lists, efficient subscriptions.

Unit tests: rules, precedence, groups, capabilities, validation, migrations, collisions, service generation. Integration: auth, registry, state, service, permissions, persistence. E2E: first launch, exclusion, group creation, widget addition, edit, control, reconnect. Mock adapter implements same interface as real adapter; fixtures include rooms/floors, basic/advanced lights, mixed climate, unavailable entities, batteries, energy, cameras, locks, multi-entity devices and large installations. Mock controls must never masquerade as real controls in production.

Required browsers: iOS Safari, Android Chrome, HA Companion iOS/Android, desktop Chrome/Safari/Firefox/Edge. Older tablets best effort Performance mode.

## 21. Release management

Semver: 0.1 technical POC, 0.2 shell/discovery, 0.3 customisation/home screen, 0.4 core apps, 0.5 public alpha, 0.9 MVP RC, 1.0 stable, 1.x additional apps. CI builds frontend, lint/typecheck, unit/Python tests, packaging validation, release artifacts. Include compiled frontend so users need no Node build tools. No publishing without owner approval.

## 22. Risks and future opportunities

HA frontend/API changes: isolate adapter and mounting. Integration differences: central capabilities/providers. Complex configuration: shared UI. Glass performance: quality modes. Data loss: versioned storage/migrations. Excess discovery: inclusion policies. Battery drain: visibility-based streams. Extension security: trusted built-ins initially. Scope: phase gates. Branding: check name/licence conflicts before release.

Future: community app/widget gallery, themes, floor plans, guest/room layouts, kiosk mode, contextual notifications, integration-specific apps. Proposed tagline: Your home. Your way.

## 23. Agent instructions (copy into AGENTS.md)

Read this specification as source of truth. Start with Phase 0 only. Validate supported HA APIs and panel/auth approach against current developer documentation and a test instance. Do not proceed beyond Phase 0 until exit criteria pass or owner approves a revised approach.

-   Build shared components/services before apps; separate HA connectivity from presentation.
-   Strict TypeScript, validated schemas, mock adapter, no hardcoded entity IDs/names/areas/units or unverified integration assumptions.
-   Capability-aware controls; preserve configuration through discovery and upgrades.
-   No YAML for ordinary users; no HA registry modifications for presentation.
-   Inclusion/exclusion and independent custom grouping are mandatory platform features.
-   Accessibility, responsiveness, reduced motion, authentication and permissions are mandatory.
-   No external cloud/telemetry without approval. No arbitrary third-party code initially.
-   Write tests alongside implementation. Never mark incomplete or mocked production features complete.
-   No destructive changes, unrelated repository edits, deployment or publishing without approval. Use a test HA instance for real control tests.
-   For each phase: review requirements, identify dependencies, record decisions, create task list, implement smallest functional increment, run lint/typecheck/tests, validate mock and real HA where applicable, update docs, report completed requirements/test results/limitations/remaining work.
-   Definition of done: requirements and acceptance tests pass, loading/empty/error/unavailable handled, mobile/desktop usable, accessibility met, persistence correct, no regressions, documentation updated.
-   Priority order: security/correctness; user control over visibility and organisation; reliability; ease of use; performance; visual presentation.
-   Record significant decisions in docs/decisions/. If supported APIs cannot satisfy a requirement, document limitation and alternatives; do not silently change requirements.

Initial assignment: create repository structure, validate custom panel registration, connect to HA, retrieve states and available registry metadata, control an authorised test light, persist configuration, establish mock environment and report technical validation before Phase 1.

## 24. Status and assumptions

This is a consolidated specification from the product planning conversation. Visual concepts are described in text rather than embedded interactive mockups. Name, licence, stack, APIs, timing and performance targets are proposals, not validated facts. No repository, implementation, deployment or live HA testing has been performed. The agent must verify feasibility in Phase 0. Preserve the product promise: zero configuration required; complete customisation available.
