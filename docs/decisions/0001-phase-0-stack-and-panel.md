# ADR 0001: Phase 0 stack and panel boundary

- Status: provisional; requires real-instance validation
- Date: 2026-12-05

## Context

The product specification proposes TypeScript, React, Vite, and a Python custom integration, but requires panel mounting and authenticated connection to be validated before commitment.

## Decision

Build the Phase 0 proof with React and Vite. Register an integration-owned sidebar panel and static path in Python. Define the custom element in a small bootstrap module and inject Home Assistant's existing `hass` object into React. Isolate all frontend-specific behaviour behind `HomeAssistantAdapter` and keep mock mode behind the same interface.

## Consequences

No token entry or storage is needed. Frontend coupling is confined to the bootstrap/adapter. This is not accepted as the long-term architecture until it works on real minimum/current Home Assistant instances and unloads cleanly.
