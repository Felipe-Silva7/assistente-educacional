from __future__ import annotations

from datetime import datetime, timezone
from typing import Any, Optional, List
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


class DisciplineBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    school_level: str = Field(..., min_length=3, max_length=20)
    grade_year: int = Field(..., ge=1)
    description: Optional[str] = None
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class DisciplineCreate(DisciplineBase):
    ...


class DisciplineUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=120)
    school_level: Optional[str] = Field(None, min_length=3, max_length=20)
    grade_year: Optional[int] = Field(None, ge=1)
    description: Optional[str] = None
    user_id: Optional[UUID] = None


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
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class UnitCreate(UnitBase):
    ...


class UnitUpdate(BaseModel):
    discipline_id: Optional[UUID] = None
    theme: Optional[str] = Field(None, min_length=2, max_length=200)
    bncc_refs: Optional[list[Any]] = None
    notes: Optional[str] = None
    position: Optional[int] = Field(None, ge=1)
    user_id: Optional[UUID] = None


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


class MaterialBase(BaseModel):
    title: str = Field(..., min_length=2, max_length=200)
    content: str
    type: str = Field(..., min_length=2, max_length=50)
    unit_id: Optional[UUID] = None
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class MaterialCreate(MaterialBase):
    ...


class MaterialUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    content: Optional[str] = None
    type: Optional[str] = Field(None, min_length=2, max_length=50)
    unit_id: Optional[UUID] = None
    user_id: Optional[UUID] = None


class Material(MaterialBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class ClassBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    subject: Optional[str] = Field(None, max_length=120)
    school_level: str = Field(..., min_length=3, max_length=20)
    grade_year: int = Field(..., ge=1)
    school_year: int = Field(..., ge=2000)
    description: Optional[str] = None
    color: Optional[str] = Field(None, min_length=4, max_length=9)
    schedule: Optional[str] = Field(None, min_length=2, max_length=100)
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class ClassCreate(ClassBase):
    ...


class ClassUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=120)
    subject: Optional[str] = Field(None, max_length=120)
    school_level: Optional[str] = Field(None, min_length=3, max_length=20)
    grade_year: Optional[int] = Field(None, ge=1)
    school_year: Optional[int] = Field(None, ge=2000)
    description: Optional[str] = None
    color: Optional[str] = Field(None, min_length=4, max_length=9)
    schedule: Optional[str] = Field(None, min_length=2, max_length=100)
    user_id: Optional[UUID] = None


class Class(ClassBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class StudentBase(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=160)
    email: Optional[EmailStr] = None
    registration_code: Optional[str] = Field(None, min_length=1, max_length=64)
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class StudentCreate(StudentBase):
    ...


class StudentUpdate(BaseModel):
    full_name: Optional[str] = Field(None, min_length=2, max_length=160)
    email: Optional[EmailStr] = None
    registration_code: Optional[str] = Field(None, min_length=1, max_length=64)
    user_id: Optional[UUID] = None


class Student(StudentBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class EnrollmentBase(BaseModel):
    class_id: UUID
    student_id: UUID
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class EnrollmentCreate(EnrollmentBase):
    ...


class EnrollmentUpdate(BaseModel):
    class_id: Optional[UUID] = None
    student_id: Optional[UUID] = None
    user_id: Optional[UUID] = None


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
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class ReportCreate(ReportBase):
    ...


class ReportUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    content: Optional[str] = None
    class_id: Optional[UUID] = None
    discipline_id: Optional[UUID] = None
    unit_id: Optional[UUID] = None
    kind: Optional[str] = Field(None, min_length=2, max_length=50)
    user_id: Optional[UUID] = None


class Report(ReportBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class ActivityBase(BaseModel):
    title: str = Field(..., min_length=2, max_length=200)
    description: Optional[str] = None
    type: str = Field(..., min_length=2, max_length=50)  # homework, exam, project, review
    subject: Optional[str] = Field(None, min_length=2, max_length=120)
    due_date: Optional[datetime] = None
    status: str = Field("active", min_length=2, max_length=20)  # active, completed, pending
    class_id: UUID
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class ActivityCreate(ActivityBase):
    ...


class ActivityUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    description: Optional[str] = None
    type: Optional[str] = Field(None, min_length=2, max_length=50)
    subject: Optional[str] = Field(None, min_length=2, max_length=120)
    due_date: Optional[datetime] = None
    status: Optional[str] = Field(None, min_length=2, max_length=20)
    class_id: Optional[UUID] = None
    user_id: Optional[UUID] = None


class Activity(ActivityBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class ActivityGradeBase(BaseModel):
    activity_id: UUID
    student_id: UUID
    score: Optional[float] = Field(None, ge=0, le=10)
    feedback: Optional[str] = None
    status: str = Field("pending", min_length=2, max_length=20)  # pending, submitted, graded
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class ActivityGradeCreate(ActivityGradeBase):
    ...


class ActivityGradeUpdate(BaseModel):
    score: Optional[float] = Field(None, ge=0, le=10)
    feedback: Optional[str] = None
    status: Optional[str] = Field(None, min_length=2, max_length=20)
    user_id: Optional[UUID] = None


class ActivityGrade(ActivityGradeBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class UserBase(BaseModel):
    email: EmailStr
    is_active: bool = True
    full_name: Optional[str] = None
    institution: Optional[str] = Field(None, min_length=2, max_length=200)
    phone: Optional[str] = Field(None, min_length=6, max_length=30)
    city: Optional[str] = Field(None, min_length=2, max_length=120)
    avatar_url: Optional[str] = Field(None, min_length=6, max_length=500)


class UserCreate(UserBase):
    password: str


class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    is_active: Optional[bool] = None
    full_name: Optional[str] = None
    institution: Optional[str] = Field(None, min_length=2, max_length=200)
    phone: Optional[str] = Field(None, min_length=6, max_length=30)
    city: Optional[str] = Field(None, min_length=2, max_length=120)
    avatar_url: Optional[str] = Field(None, min_length=6, max_length=500)


class UserProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    institution: Optional[str] = Field(None, min_length=2, max_length=200)
    phone: Optional[str] = Field(None, min_length=6, max_length=30)
    city: Optional[str] = Field(None, min_length=2, max_length=120)
    avatar_url: Optional[str] = Field(None, min_length=6, max_length=500)


class UserPublic(UserBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


class Token(BaseModel):
    access_token: str
    token_type: str


# ==================== SCHOOL PROFILE SCHEMAS ====================


class SchoolProfileBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    institution: Optional[str] = Field(None, max_length=200)
    city: Optional[str] = Field(None, max_length=120)
    is_default: bool = False
    color: Optional[str] = Field(None, min_length=4, max_length=9)
    user_id: Optional[UUID] = None

    @field_validator('institution', 'city', mode='before')
    def empty_string_to_none(cls, v):
        if v == "":
            return None
        return v
    
    @field_validator('institution', 'city')
    def validate_min_length_if_provided(cls, v):
        if v is not None and len(v) < 2:
            raise ValueError('must have at least 2 characters')
        return v


class SchoolProfileCreate(SchoolProfileBase):
    ...


class SchoolProfileUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=120)
    institution: Optional[str] = Field(None, max_length=200)
    city: Optional[str] = Field(None, max_length=120)
    is_default: Optional[bool] = None
    color: Optional[str] = Field(None, min_length=4, max_length=9)
    user_id: Optional[UUID] = None

    @field_validator('institution', 'city', mode='before')
    def empty_string_to_none(cls, v):
        if v == "":
            return None
        return v
    
    @field_validator('institution', 'city')
    def validate_min_length_if_provided(cls, v):
        if v is not None and len(v) < 2:
            raise ValueError('must have at least 2 characters')
        return v


class SchoolProfile(SchoolProfileBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)


# ==================== AI GENERATION SCHEMAS ====================

class GenerateLessonRequest(BaseModel):
    title: str
    subject: str
    grade: str
    topic: str
    duration: str = "60"
    objectives: Optional[str] = None
    lesson_type: str = Field(default="hybrid", alias="lessonType")
    difficulty: str = "intermediate"
    students_count: int = Field(default=30, alias="studentsCount")
    include_activities: bool = Field(default=True, alias="includeActivities")
    include_materials: bool = Field(default=True, alias="includeMaterials")
    include_assessment: bool = Field(default=True, alias="includeAssessment")
    custom_instructions: Optional[str] = Field(default=None, alias="customInstructions")

    model_config = ConfigDict(populate_by_name=True)


class GenerateSlidesRequest(BaseModel):
    title: str
    subject: str
    topic: str
    audience: str = "Estudantes"
    slide_style: str = Field(default="educational", alias="slideStyle")
    color_scheme: str = Field(default="blue", alias="colorScheme")
    slide_count: str = Field(default="15", alias="slideCount")
    include_images: bool = Field(default=True, alias="includeImages")
    include_diagrams: bool = Field(default=True, alias="includeDiagrams")
    include_examples: bool = Field(default=True, alias="includeExamples")
    include_summary: bool = Field(default=True, alias="includeSummary")
    custom_instructions: Optional[str] = Field(default=None, alias="customInstructions")

    model_config = ConfigDict(populate_by_name=True)


class GenerateEvaluationRequest(BaseModel):
    title: str
    class_name: str = Field(..., alias="class")
    type: str  # homework, exam, project, review
    due_date: str = Field(..., alias="dueDate")
    description: str
    subject: Optional[str] = None
    grade: Optional[str] = None
    difficulty: str = "intermediate"
    include_rubric: bool = Field(default=True, alias="includeRubric")
    include_answer_key: bool = Field(default=True, alias="includeAnswerKey")
    custom_instructions: Optional[str] = Field(default=None, alias="customInstructions")

    model_config = ConfigDict(populate_by_name=True)

# ==================== DASHBOARD SCHEMAS ====================

class DashboardStats(BaseModel):
    students: int
    classes: int
    activities: int
    completion_rate: int
    total_enrollments: int
    total_submissions: int
    expected_submissions: int

class RecentActivity(BaseModel):
    id: UUID
    title: str
    class_name: str
    due_date: Optional[datetime]
    status: str
    submissions: int
    total_students: int

class TopClass(BaseModel):
    id: UUID
    name: str
    subject: Optional[str]
    students_count: int
    color: Optional[str]

class DashboardOverview(BaseModel):
    stats: DashboardStats
    recent_activities: List[RecentActivity]
    top_classes: List[TopClass]
