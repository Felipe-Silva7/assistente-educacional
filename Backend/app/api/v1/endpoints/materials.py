from typing import Any, List
from uuid import UUID

from app.api.deps import get_material_service
from app.domain.schemas import Material, MaterialCreate, MaterialUpdate
from app.services.materials_service import MaterialsService
from fastapi import APIRouter, Depends, HTTPException, status

router = APIRouter()


@router.get("/", response_model=List[Material])
async def read_materials(
    skip: int = 0,
    limit: int = 100,
    service: MaterialsService = Depends(get_material_service),
) -> Any:
    """
    Retrieve materials.
    """
    return await service.list_materials(skip=skip, limit=limit)


@router.post("/", response_model=Material, status_code=status.HTTP_201_CREATED)
async def create_material(
    material_in: MaterialCreate,
    service: MaterialsService = Depends(get_material_service),
) -> Any:
    """
    Create new material.
    """
    return await service.create_material(material_in)


@router.get("/{id}", response_model=Material)
async def read_material(
    id: UUID,
    service: MaterialsService = Depends(get_material_service),
) -> Any:
    """
    Get material by ID.
    """
    material = await service.get_material(id)
    if not material:
        raise HTTPException(status_code=404, detail="Material not found")
    return material


@router.put("/{id}", response_model=Material)
async def update_material(
    id: UUID,
    material_in: MaterialUpdate,
    service: MaterialsService = Depends(get_material_service),
) -> Any:
    """
    Update a material.
    """
    material = await service.update_material(id, material_in)
    if not material:
        raise HTTPException(status_code=404, detail="Material not found")
    return material


@router.delete("/{id}", response_model=bool)
async def delete_material(
    id: UUID,
    service: MaterialsService = Depends(get_material_service),
) -> Any:
    """
    Delete a material.
    """
    success = await service.delete_material(id)
    if not success:
        raise HTTPException(status_code=404, detail="Material not found")
    return success
