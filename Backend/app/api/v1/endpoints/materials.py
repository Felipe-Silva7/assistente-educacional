from typing import Any, List, Optional
from uuid import UUID

from app.api.deps import get_current_user, get_material_service
from app.domain.schemas import Material, MaterialCreate, MaterialUpdate, UserPublic
from app.services.materials_service import MaterialsService
from fastapi import APIRouter, Depends, HTTPException, status

router = APIRouter()


@router.get("/", response_model=List[Material])
async def read_materials(
    skip: int = 0,
    limit: int = 100,
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: MaterialsService = Depends(get_material_service),
) -> Any:
    """
    Retrieve materials.
    """
    return await service.repository.get_all_owned(
        current_user.id, skip=skip, limit=limit, school_profile_id=school_profile_id
    )


@router.post("/", response_model=Material, status_code=status.HTTP_201_CREATED)
async def create_material(
    material_in: MaterialCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: MaterialsService = Depends(get_material_service),
) -> Any:
    """
    Create new material.
    """
    return await service.create_material(material_in.model_copy(update={"user_id": current_user.id}))


@router.get("/{id}", response_model=Material)
async def read_material(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: MaterialsService = Depends(get_material_service),
) -> Any:
    """
    Get material by ID.
    """
    material = await service.repository.get_owned(id, current_user.id)
    if not material:
        raise HTTPException(status_code=404, detail="Material not found")
    return material


@router.put("/{id}", response_model=Material)
async def update_material(
    id: UUID,
    material_in: MaterialUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: MaterialsService = Depends(get_material_service),
) -> Any:
    """
    Update a material.
    """
    material = await service.repository.update_owned(id, material_in, current_user.id)
    if not material:
        raise HTTPException(status_code=404, detail="Material not found")
    return material


@router.delete("/{id}", response_model=bool)
async def delete_material(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: MaterialsService = Depends(get_material_service),
) -> Any:
    """
    Delete a material.
    """
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Material not found")
    return success
