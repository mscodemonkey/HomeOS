# ADR 0003: Reproducible Phase 0 validation matrix

- Status: provisional; CI and real-instance validation pending
- Date: 2026-12-05

## Context

Home Assistant and `pytest-homeassistant-custom-component` releases are tightly paired. Unbounded test dependencies resolved to incompatible Core and Python combinations. A transitive cloud test dependency also selected a LiteLLM source release requiring a newer local Rust compiler, despite HomeOS having no runtime Python dependencies.

## Decision

Pin the initial validation matrix to Python 3.13.2+, Home Assistant 2025.12.4, test harness 0.13.301, and LiteLLM 1.90.7. Keep the integration manifest's runtime `requirements` empty. Validate the same HomeOS build on the current stable Home Assistant release before closing Phase 0.

## Consequences

Local Python tests are reproducible and pass. The minimum supported HA version remains provisional. The direct LiteLLM pin is development-only and must be revisited when the test matrix advances.
