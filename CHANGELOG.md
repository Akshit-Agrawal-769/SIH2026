# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added
- Reproducible Python dependency lockfile (`data-service/requirements.lock`) and dev dependencies (`data-service/requirements-dev.txt`).
- Explicit Node.js version pin (`.nvmrc` and `engines` in `frontend/package.json` and `gateway/package.json`).
- Backend security and FastAPI endpoint tests (`data-service/tests/test_security_and_api.py`).
- Gateway JWT/auth unit tests (`gateway/test/gateway.test.ts`).
- Frontend Zustand store behavioral tests (`frontend/src/store/useOceanStore.test.ts`).
- `X-Request-ID` correlation header middleware in `gateway/src/index.ts`.
- `data-service/pyproject.toml` for Ruff, Mypy, and Pytest configuration.
- `CONTRIBUTING.md` and `CHANGELOG.md`.

### Changed
- Updated `data-service/Dockerfile` to install from `requirements.lock`.
- Updated `.env.example` with `JWT_SECRET`, `ADMIN_API_TOKEN`, `CORS_ALLOWED_ORIGINS`, `RATE_LIMIT_PER_MINUTE`, `OCEAN_DATA_ROOT`, and `IBR_LIVE_CONCURRENCY`.
- Enhanced `.github/workflows/ci.yml` with concurrency control, Ruff linting, Pytest coverage threshold (`--cov-fail-under=30`), and Gateway tests.
