# Contributing to SIH26

## Branching & Pull Requests

- Branch from `main` using descriptive names (`feat/...`, `fix/...`, `improvement/...`).
- Keep commits focused and atomic.
- Ensure all CI checks pass before requesting review.

## Scientific Data Integrity

- **No synthetic oceanographic data** in production code or datasets.
- Preserve authentic dataset provenance, units, timestamps, coordinate systems, and quality-control flags.
- Test fixtures using small synthetic arrays must be isolated under `tests/` and clearly marked as test fixtures.

## Running Tests & Linting

- **Data Service (Python)**:
  ```bash
  cd data-service
  ruff check app
  PYTHONPATH=. pytest tests/test_engine_unit.py tests/test_security_and_api.py --cov=app
  ```
- **Gateway (Node.js)**:
  ```bash
  cd gateway
  npm run build && npm test
  ```
- **Frontend (React + Vite)**:
  ```bash
  cd frontend
  npx vitest run && npm run build
  ```
