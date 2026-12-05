# Architecture

## Phase 0 vertical slice

Home Assistant loads `custom_components/homeos`, creates one config entry, registers a `/homeos` sidebar panel, serves the compiled frontend from the integration directory, and exposes authenticated `homeos/*` WebSocket commands. Configuration is stored with Home Assistant's versioned `Store` helper. Unloading the entry removes the panel and static path without touching entities, dashboards, or registries.

The React frontend receives Home Assistant's already-authenticated `hass` object from the panel custom element. `HomeAssistantAdapter` wraps `hass.connection.sendMessagePromise`, `hass.callService`, and live state updates; it never requests or stores a token. `MockHomeAssistantAdapter` implements the same contract for standalone development and is visibly identified.

```text
React diagnostic panel
  -> HomeAssistantAdapter (in-panel) or MockHomeAssistantAdapter (standalone)
  -> injected HA connection / service API
  -> HomeOS authenticated WebSocket commands
  -> versioned HA Store
```

The Phase 0 UI deliberately performs no automatic device commands. Registry calls are read-only. A light command requires an operator-entered `light.*` entity ID and a confirmation for every call.

## Boundaries for later phases

The adapter interfaces, configuration schema, and storage revision model are foundations. Phase 0 does not claim the product's discovery, capability, profile, grouping, app, widget, or design-system requirements are implemented.

See the architecture decision records in `docs/decisions/`, including the Phase 0 stack, versioned storage, and local-development deployment decisions.
