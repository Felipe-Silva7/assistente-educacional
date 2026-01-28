from __future__ import annotations

from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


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
