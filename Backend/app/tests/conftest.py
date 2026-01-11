from datetime import datetime, timezone
from typing import Generator, List, Optional
from uuid import UUID, uuid4

import pytest
from app.api.deps import get_material_service, get_user_service
from app.domain.schemas import (
    Material,
    MaterialCreate,
    MaterialUpdate,
    UserCreateDB,
    UserInDB,
)
from app.main import app
from app.services.materials_service import MaterialsService
from app.services.users_service import UsersService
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


class FakeUserRepository:
    def __init__(self) -> None:
        self._db: List[UserInDB] = []

    async def get(self, id: UUID) -> Optional[UserInDB]:
        for item in self._db:
            if item.id == id:
                return item
        return None

    async def get_all(self, skip: int = 0, limit: int = 100) -> List[UserInDB]:
        return self._db[skip : skip + limit]

    async def create(self, schema: UserCreateDB) -> UserInDB:
        user = UserInDB(
            id=uuid4(),
            created_at=datetime.now(timezone.utc),
            updated_at=datetime.now(timezone.utc),
            **schema.model_dump(),
        )
        self._db.append(user)
        return user

    async def update(self, id: UUID, schema) -> Optional[UserInDB]:
        return await self.get(id)

    async def delete(self, id: UUID) -> bool:
        for i, item in enumerate(self._db):
            if item.id == id:
                self._db.pop(i)
                return True
        return False

    async def get_by_email(self, email: str) -> Optional[UserInDB]:
        for item in self._db:
            if item.email == email:
                return item
        return None


def override_material_service(
    material_repo: FakeMaterialRepository,
) -> MaterialsService:
    return MaterialsService(material_repo)


def override_user_service(user_repo: FakeUserRepository) -> UsersService:
    return UsersService(user_repo)


@pytest.fixture(scope="module")
def client() -> Generator:
    material_repo = FakeMaterialRepository()
    user_repo = FakeUserRepository()

    app.dependency_overrides[get_material_service] = lambda: override_material_service(
        material_repo
    )
    app.dependency_overrides[get_user_service] = lambda: override_user_service(
        user_repo
    )
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.pop(get_material_service, None)
    app.dependency_overrides.pop(get_user_service, None)
