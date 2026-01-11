from __future__ import annotations

from typing import List, Optional
from uuid import UUID

from app.db.repositories import BaseRepository
from app.domain.schemas import Material, MaterialCreate, MaterialUpdate


class MaterialsService:
    def __init__(
        self, repository: BaseRepository[Material, MaterialCreate, MaterialUpdate]
    ) -> None:
        self.repository = repository

    async def get_material(self, id: UUID) -> Optional[Material]:
        return await self.repository.get(id)

    async def list_materials(self, skip: int = 0, limit: int = 100) -> List[Material]:
        return await self.repository.get_all(skip, limit)

    async def create_material(self, material_in: MaterialCreate) -> Material:
        return await self.repository.create(material_in)

    async def update_material(
        self, id: UUID, material_in: MaterialUpdate
    ) -> Optional[Material]:
        return await self.repository.update(id, material_in)

    async def delete_material(self, id: UUID) -> bool:
        return await self.repository.delete(id)
