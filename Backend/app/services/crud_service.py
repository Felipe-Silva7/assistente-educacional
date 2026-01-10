from __future__ import annotations

from typing import Generic, List, Optional, TypeVar
from uuid import UUID

from app.db.repositories import BaseRepository

T = TypeVar("T")
C = TypeVar("C")
U = TypeVar("U")


class CrudService(Generic[T, C, U]):
    def __init__(self, repository: BaseRepository[T, C, U]) -> None:
        self.repository = repository

    async def get(self, id: UUID) -> Optional[T]:
        return await self.repository.get(id)

    async def list(self, skip: int = 0, limit: int = 100) -> List[T]:
        return await self.repository.get_all(skip, limit)

    async def create(self, item_in: C) -> T:
        return await self.repository.create(item_in)

    async def update(self, id: UUID, item_in: U) -> Optional[T]:
        return await self.repository.update(id, item_in)

    async def delete(self, id: UUID) -> bool:
        return await self.repository.delete(id)
