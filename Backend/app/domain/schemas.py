from __future__ import annotations

from datetime import datetime, timezone
from typing import Any, Optional
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class DisciplineBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    school_level: str = Field(..., min_length=3, max_length=20)
    grade_year: int = Field(..., ge=1)
    description: Optional[str] = None


class DisciplineCreate(DisciplineBase):
    ...


class DisciplineUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=120)
    school_level: Optional[str] = Field(None, min_length=3, max_length=20)
    grade_year: Optional[int] = Field(None, ge=1)
    description: Optional[str] = None


class Discipline(DisciplineBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class UnitBase(BaseModel):
    discipline_id: UUID
    theme: str = Field(..., min_length=2, max_length=200)
    bncc_refs: list[Any] = Field(default_factory=list)
    notes: Optional[str] = None
    position: int = Field(1, ge=1)


class UnitCreate(UnitBase):
    ...


class UnitUpdate(BaseModel):
    discipline_id: Optional[UUID] = None
    theme: Optional[str] = Field(None, min_length=2, max_length=200)
    bncc_refs: Optional[list[Any]] = None
    notes: Optional[str] = None
    position: Optional[int] = Field(None, ge=1)


class Unit(UnitBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class UnitMaterialBase(BaseModel):
    unit_id: UUID
    kind: str = Field(..., min_length=3, max_length=20)
    title: str = Field(..., min_length=2, max_length=200)
    content: str


class UnitMaterialCreate(UnitMaterialBase):
    ...


class UnitMaterialUpdate(BaseModel):
    unit_id: Optional[UUID] = None
    kind: Optional[str] = Field(None, min_length=3, max_length=20)
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    content: Optional[str] = None


class UnitMaterial(UnitMaterialBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class MaterialBase(BaseModel):
    title: str = Field(..., min_length=2, max_length=200)
    content: str
    type: str = Field(..., min_length=2, max_length=50)
    unit_id: Optional[UUID] = None


class MaterialCreate(MaterialBase):
    ...


class MaterialUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    content: Optional[str] = None
    type: Optional[str] = Field(None, min_length=2, max_length=50)
    unit_id: Optional[UUID] = None


class Material(MaterialBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class ClassBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    school_level: str = Field(..., min_length=3, max_length=20)
    grade_year: int = Field(..., ge=1)
    school_year: int = Field(..., ge=2000)
    description: Optional[str] = None


class ClassCreate(ClassBase):
    ...


class ClassUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=120)
    school_level: Optional[str] = Field(None, min_length=3, max_length=20)
    grade_year: Optional[int] = Field(None, ge=1)
    school_year: Optional[int] = Field(None, ge=2000)
    description: Optional[str] = None


class Class(ClassBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class StudentBase(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=160)
    email: Optional[EmailStr] = None
    registration_code: Optional[str] = Field(None, min_length=1, max_length=64)


class StudentCreate(StudentBase):
    ...


class StudentUpdate(BaseModel):
    full_name: Optional[str] = Field(None, min_length=2, max_length=160)
    email: Optional[EmailStr] = None
    registration_code: Optional[str] = Field(None, min_length=1, max_length=64)


class Student(StudentBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class EnrollmentBase(BaseModel):
    class_id: UUID
    student_id: UUID


class EnrollmentCreate(EnrollmentBase):
    ...


class EnrollmentUpdate(BaseModel):
    class_id: Optional[UUID] = None
    student_id: Optional[UUID] = None


class Enrollment(EnrollmentBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class ReportBase(BaseModel):
    title: str = Field(..., min_length=2, max_length=200)
    content: str
    class_id: Optional[UUID] = None
    discipline_id: Optional[UUID] = None
    unit_id: Optional[UUID] = None
    kind: str = Field("general", min_length=2, max_length=50)


class ReportCreate(ReportBase):
    ...


class ReportUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    content: Optional[str] = None
    class_id: Optional[UUID] = None
    discipline_id: Optional[UUID] = None
    unit_id: Optional[UUID] = None
    kind: Optional[str] = Field(None, min_length=2, max_length=50)


class Report(ReportBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class UserBase(BaseModel):
    email: EmailStr
    is_active: bool = True
    is_superuser: bool = False
    full_name: Optional[str] = None


class UserCreate(UserBase):
    password: str


class UserCreateDB(UserBase):
    hashed_password: str


class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    is_active: Optional[bool] = None
    is_superuser: Optional[bool] = None
    full_name: Optional[str] = None


class UserPublic(UserBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class UserInDB(UserPublic):
    hashed_password: str


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenPayload(BaseModel):
    sub: Optional[str] = None
