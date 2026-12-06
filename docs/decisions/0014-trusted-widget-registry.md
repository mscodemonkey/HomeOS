# ADR 0014: Widgets come from a trusted typed registry

Date: 2026-12-06

## Status

Accepted

## Context

Widget instances need independent configuration and lifecycle handling inside an authenticated Home Assistant session. Executing imported or arbitrary widget code would create an unacceptable trust boundary before a permissions and compatibility model exists.

## Decision

Phase 3 widgets are registered at build time in a typed, trusted registry. Each definition declares its ID, metadata, component, default configuration, supported sizes and configuration validator. Persisted instances contain only the registry ID, validated data and layout position; they never contain executable code.

Every widget renders inside an error boundary. Stateful widgets own and release their resources through React lifecycle hooks. Known widget types receive matching server-side configuration and size validation. Unknown persisted types remain identifiable and render a recoverable error instead of executing code.

## Consequences

- Multiple independent instances can share an implementation without sharing configuration.
- Gallery additions require reviewed source changes and tests.
- Community executable widgets remain deferred until the product specification's trust and permissions work is complete.
