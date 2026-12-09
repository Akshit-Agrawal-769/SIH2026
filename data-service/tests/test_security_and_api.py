"""Tests for security guards and FastAPI app endpoints."""

from __future__ import annotations

import pytest
from fastapi import HTTPException
from fastapi.testclient import TestClient

from app.main import app
from app.security import require_admin_token


class TestRequireAdminToken:
    def test_disabled_when_env_unset(self, monkeypatch: pytest.MonkeyPatch) -> None:
        monkeypatch.delenv("ADMIN_API_TOKEN", raising=False)
        with pytest.raises(HTTPException) as exc:
            require_admin_token(x_admin_token="anything")
        assert exc.value.status_code == 403

    def test_rejects_empty_token(self, monkeypatch: pytest.MonkeyPatch) -> None:
        monkeypatch.setenv("ADMIN_API_TOKEN", "secret-token-123")
        with pytest.raises(HTTPException) as exc:
            require_admin_token(x_admin_token="")
        assert exc.value.status_code == 401

    def test_rejects_wrong_token(self, monkeypatch: pytest.MonkeyPatch) -> None:
        monkeypatch.setenv("ADMIN_API_TOKEN", "secret-token-123")
        with pytest.raises(HTTPException) as exc:
            require_admin_token(x_admin_token="wrong-token")
        assert exc.value.status_code == 401

    def test_accepts_valid_token(self, monkeypatch: pytest.MonkeyPatch) -> None:
        monkeypatch.setenv("ADMIN_API_TOKEN", "secret-token-123")
        assert require_admin_token(x_admin_token="secret-token-123") is None


class TestFastApiApp:
    def test_health_endpoint(self) -> None:
        client = TestClient(app)
        res = client.get("/api/health")
        assert res.status_code == 200
        body = res.json()
        assert body["status"] in {"healthy", "ok", "degraded"}

    def test_unknown_route_returns_404(self) -> None:
        client = TestClient(app)
        res = client.get("/api/v1/does-not-exist")
        assert res.status_code == 404
