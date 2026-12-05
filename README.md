# HomeOS

HomeOS is a proposed local-first, iOS-inspired operating interface for Home Assistant, distributed as a HACS custom integration.

The project is in **Phase 0: Technical Validation**. It is not ready for installation or general use. The master requirements are in [`HomeOS_PRODUCT.md`](HomeOS_PRODUCT.md); progress and validation gates are in [`docs/PHASE_0_STATUS.md`](docs/PHASE_0_STATUS.md).

## Phase 0 quick start

Requirements: Node.js 22+, npm 10+, Python 3.13, and `uv`.

```sh
npm --prefix frontend install
npm --prefix frontend run check
uv sync --all-groups
uv run pytest
```

Run the standalone mock panel:

```sh
npm --prefix frontend run dev
```

The mock mode is visibly labelled and never connects to or controls a real Home Assistant instance. Real-instance validation instructions are in [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md).

## Safety

Do not use a production light for validation. The real-light test is disabled until the operator explicitly enters an entity ID in the Phase 0 panel and confirms each command. HomeOS stores no long-lived token.

## Licence

MIT; see [`LICENSE`](LICENSE). The HomeOS name remains subject to pre-release conflict review.
