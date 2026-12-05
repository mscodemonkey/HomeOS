# HomeOS agent instructions

`HomeOS_PRODUCT.md` is the source of truth. Read it in full before changing this repository. Start with Phase 0 only. Validate supported Home Assistant APIs and the panel/authentication approach against current developer documentation and a test instance. Do not proceed beyond Phase 0 until every exit criterion passes or the owner explicitly approves a revised approach.

- Build shared components and services before apps; separate Home Assistant connectivity from presentation.
- Use strict TypeScript, validated schemas, a mock adapter, and no hard-coded entity IDs, names, areas, units, or unverified integration assumptions.
- Make controls capability-aware and preserve configuration through discovery and upgrades.
- Require no YAML from ordinary users and never modify the Home Assistant registry for presentation.
- Treat inclusion/exclusion and independent custom grouping as mandatory platform features.
- Treat accessibility, responsiveness, reduced motion, authentication, and permissions as mandatory.
- Add no external cloud service or telemetry without approval. Do not execute arbitrary third-party code initially.
- Write tests alongside implementation. Never mark incomplete or mocked production features complete.
- Make no destructive changes, unrelated repository edits, deployment, or publication without approval. Use a test Home Assistant instance for real control tests.
- For every phase: review requirements, identify dependencies, record decisions, create a task list, implement the smallest functional increment, run lint/typecheck/tests, validate mock and real Home Assistant where applicable, update documentation, and report completed requirements, test results, limitations, and remaining work.
- Definition of done: requirements and acceptance tests pass; loading, empty, error, and unavailable states are handled; mobile and desktop are usable; accessibility is met; persistence is correct; no regressions exist; and documentation is current.
- Priority: security/correctness; user control over visibility and organisation; reliability; ease of use; performance; visual presentation.
- Record significant decisions in `docs/decisions/`. If supported APIs cannot satisfy a requirement, document the limitation and alternatives rather than changing the requirement silently.

## Current phase

Phase 2 — Discovery and Configuration. Phase 1 passed. Implement discovery, capability foundations, entity management, automatic/manual/rule inclusion, exclusions, virtual groups, overrides, versioned persistence, migrations, and new-device policy. Do not begin editable home-screen layouts, widgets, Control Centre, or production app functionality until the Phase 2 exit criterion passes.

Update `docs/PHASE_0_STATUS.md` after each validation session. A local build or mock-mode test does not satisfy a real-instance exit criterion.
