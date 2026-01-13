from datetime import datetime, timezone
from types import SimpleNamespace
from typing import Generator, List, Optional
from uuid import UUID, uuid4

import pytest
from app.api.deps import get_material_service, get_supabase_anon, get_supabase_service
from app.domain.schemas import (
    Material,
    MaterialCreate,
    MaterialUpdate,
)
from app.main import app
from app.services.materials_service import MaterialsService
from fastapi.testclient import TestClient


class FakeMaterialRepository:
    def __init__(self) -> None:
        self._db: List[Material] = []

    async def get(self, id: UUID) -> Optional[Material]:
        for item in self._db:
            if item.id == id:
                return item
        return None

    async def get_all(self, skip: int = 0, limit: int = 100) -> List[Material]:
        return self._db[skip : skip + limit]

    async def create(self, schema: MaterialCreate) -> Material:
        material = Material(
            id=uuid4(),
            created_at=datetime.now(timezone.utc),
            **schema.model_dump(),
        )
        self._db.append(material)
        return material

    async def update(self, id: UUID, schema: MaterialUpdate) -> Optional[Material]:
        for i, item in enumerate(self._db):
            if item.id == id:
                update_data = schema.model_dump(exclude_unset=True)
                updated_item = item.model_copy(update=update_data)
                self._db[i] = updated_item
                return updated_item
        return None

    async def delete(self, id: UUID) -> bool:
        for i, item in enumerate(self._db):
            if item.id == id:
                self._db.pop(i)
                return True
        return False


def override_material_service(
    material_repo: FakeMaterialRepository,
) -> MaterialsService:
    return MaterialsService(material_repo)


class FakeSupabaseAuth:
    def __init__(self) -> None:
        self._users_by_email: dict[str, dict[str, str]] = {}

    def sign_up(self, payload: dict) -> SimpleNamespace:
        email = payload["email"]
        password = payload["password"]
        if email in self._users_by_email:
            raise ValueError("User already exists")
        user_id = str(uuid4())
        self._users_by_email[email] = {
            "id": user_id,
            "email": email,
            "password": password,
        }
        return SimpleNamespace(
            user=SimpleNamespace(id=user_id, email=email),
            session=None,
        )

    def sign_in_with_password(self, payload: dict) -> SimpleNamespace:
        email = payload["email"]
        password = payload["password"]
        user = self._users_by_email.get(email)
        if not user or user["password"] != password:
            raise ValueError("Invalid credentials")
        return SimpleNamespace(
            user=SimpleNamespace(id=user["id"], email=email),
            session=SimpleNamespace(access_token="test-access-token"),
        )

    def get_user(self, jwt: str | None = None) -> SimpleNamespace:
        if not jwt:
            return SimpleNamespace(user=None)
        return SimpleNamespace(
            user=SimpleNamespace(id=str(uuid4()), email="teacher@example.com")
        )


class FakeSupabaseClient:
    def __init__(self) -> None:
        self.auth = FakeSupabaseAuth()
        self._tables: dict[str, list[dict]] = {"users": []}

    def table(self, name: str):
        return FakeSupabaseTable(self._tables, name)


class FakeSupabaseTable:
    def __init__(self, tables: dict[str, list[dict]], name: str) -> None:
        self._tables = tables
        self._name = name
        self._pending: dict | None = None

    def upsert(self, payload: dict):
        self._pending = payload
        return self

    def execute(self) -> SimpleNamespace:
        if self._pending is None:
            return SimpleNamespace(data=[])
        table = self._tables.setdefault(self._name, [])
        table.append(self._pending)
        return SimpleNamespace(data=[self._pending])


@pytest.fixture(scope="module")
def client() -> Generator:
    material_repo = FakeMaterialRepository()
    supabase_client = FakeSupabaseClient()

    app.dependency_overrides[get_material_service] = lambda: override_material_service(
        material_repo
    )
    app.dependency_overrides[get_supabase_anon] = lambda: supabase_client
    app.dependency_overrides[get_supabase_service] = lambda: supabase_client
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.pop(get_material_service, None)
    app.dependency_overrides.pop(get_supabase_anon, None)
    app.dependency_overrides.pop(get_supabase_service, None)
