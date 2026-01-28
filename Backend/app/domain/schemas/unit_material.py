from __future__ import annotations

from datetime import datetime, timezone
from typing import Optional
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, Field


class UnitMaterialBase(BaseModel):
    unit_id: UUID
    kind: str = Field(..., min_length=3, max_length=20)
    title: str = Field(..., min_length=2, max_length=200)
    content: str
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class UnitMaterialCreate(UnitMaterialBase):
    ...


class UnitMaterialUpdate(BaseModel):
    unit_id: Optional[UUID] = None
    kind: Optional[str] = Field(None, min_length=3, max_length=20)
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    content: Optional[str] = None
    user_id: Optional[UUID] = None


class UnitMaterial(UnitMaterialBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)
