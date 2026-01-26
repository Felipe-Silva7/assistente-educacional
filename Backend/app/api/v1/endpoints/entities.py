from typing import Any, List
from uuid import UUID
from typing import Optional

from app.api.deps import (
    get_class_service,
    get_discipline_service,
    get_enrollment_service,
    get_current_user,
    get_report_service,
    get_student_service,
    get_unit_material_service,
    get_unit_service,
    get_activity_service,
    get_activity_grade_service,
    get_school_profile_service,
)
from app.domain.schemas import (
    Class,
    ClassCreate,
    ClassUpdate,
    Discipline,
    DisciplineCreate,
    DisciplineUpdate,
    Enrollment,
    EnrollmentCreate,
    EnrollmentUpdate,
    Report,
    ReportCreate,
    ReportUpdate,
    Student,
    StudentCreate,
    StudentUpdate,
    Unit,
    UnitCreate,
    UnitMaterial,
    UnitMaterialCreate,
    UnitMaterialUpdate,
    UnitUpdate,
    Activity,
    ActivityCreate,
    ActivityUpdate,
    ActivityGrade,
    ActivityGradeCreate,
    ActivityGradeUpdate,
    UserPublic,
    SchoolProfile,
    SchoolProfileCreate,
    SchoolProfileUpdate,
)
from app.services.crud_service import CrudService
from app.core.cache import invalidate_entity_cache
from fastapi import APIRouter, Depends, HTTPException, status

router = APIRouter()


@router.get("/disciplines/", response_model=List[Discipline])
async def read_disciplines(
    skip: int = 0,
    limit: int = 100,
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_discipline_service),
) -> Any:
    return await service.repository.get_all_owned(
        current_user.id, skip=skip, limit=limit, school_profile_id=school_profile_id
    )


@router.post(
    "/disciplines/", response_model=Discipline, status_code=status.HTTP_201_CREATED
)
async def create_discipline(
    item_in: DisciplineCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_discipline_service),
) -> Any:
    return await service.create(item_in.model_copy(update={"user_id": current_user.id}))


@router.get("/disciplines/{id}", response_model=Discipline)
async def read_discipline(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_discipline_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Discipline not found")
    return item


@router.put("/disciplines/{id}", response_model=Discipline)
async def update_discipline(
    id: UUID,
    item_in: DisciplineUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_discipline_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Discipline not found")
    return item


@router.delete("/disciplines/{id}", response_model=bool)
async def delete_discipline(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_discipline_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Discipline not found")
    return success


@router.get("/units/", response_model=List[Unit])
async def read_units(
    skip: int = 0,
    limit: int = 100,
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_service),
) -> Any:
    return await service.repository.get_all_owned(
        current_user.id, skip=skip, limit=limit, school_profile_id=school_profile_id
    )


@router.post("/units/", response_model=Unit, status_code=status.HTTP_201_CREATED)
async def create_unit(
    item_in: UnitCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_service),
) -> Any:
    return await service.create(item_in.model_copy(update={"user_id": current_user.id}))


@router.get("/units/{id}", response_model=Unit)
async def read_unit(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Unit not found")
    return item


@router.put("/units/{id}", response_model=Unit)
async def update_unit(
    id: UUID,
    item_in: UnitUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Unit not found")
    return item


@router.delete("/units/{id}", response_model=bool)
async def delete_unit(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Unit not found")
    return success


@router.get("/unit-materials/", response_model=List[UnitMaterial])
async def read_unit_materials(
    skip: int = 0,
    limit: int = 100,
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_material_service),
) -> Any:
    return await service.repository.get_all_owned(
        current_user.id, skip=skip, limit=limit, school_profile_id=school_profile_id
    )


@router.post(
    "/unit-materials/",
    response_model=UnitMaterial,
    status_code=status.HTTP_201_CREATED,
)
async def create_unit_material(
    item_in: UnitMaterialCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_material_service),
) -> Any:
    return await service.create(item_in.model_copy(update={"user_id": current_user.id}))


@router.get("/unit-materials/{id}", response_model=UnitMaterial)
async def read_unit_material(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_material_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Unit material not found")
    return item


@router.put("/unit-materials/{id}", response_model=UnitMaterial)
async def update_unit_material(
    id: UUID,
    item_in: UnitMaterialUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_material_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Unit material not found")
    return item


@router.delete("/unit-materials/{id}", response_model=bool)
async def delete_unit_material(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_unit_material_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Unit material not found")
    return success


@router.get("/classes/", response_model=List[Class])
async def read_classes(
    skip: int = 0,
    limit: int = 100,
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_class_service),
) -> Any:
    return await service.repository.get_all_owned(
        current_user.id, skip=skip, limit=limit, school_profile_id=school_profile_id
    )


@router.post("/classes/", response_model=Class, status_code=status.HTTP_201_CREATED)
async def create_class(
    item_in: ClassCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_class_service),
) -> Any:
    result = await service.create(item_in.model_copy(update={"user_id": current_user.id}))
    await invalidate_entity_cache("classes", str(current_user.id))
    return result


@router.get("/classes/{id}", response_model=Class)
async def read_class(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_class_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Class not found")
    return item


@router.put("/classes/{id}", response_model=Class)
async def update_class(
    id: UUID,
    item_in: ClassUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_class_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Class not found")
    await invalidate_entity_cache("classes", str(current_user.id))
    return item


@router.delete("/classes/{id}", response_model=bool)
async def delete_class(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_class_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Class not found")
    await invalidate_entity_cache("classes", str(current_user.id))
    return success


@router.get("/students/", response_model=List[Student])
async def read_students(
    skip: int = 0,
    limit: int = 100,
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_student_service),
) -> Any:
    return await service.repository.get_all_owned(
        current_user.id, skip=skip, limit=limit, school_profile_id=school_profile_id
    )


@router.post("/students/", response_model=Student, status_code=status.HTTP_201_CREATED)
async def create_student(
    item_in: StudentCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_student_service),
) -> Any:
    result = await service.create(item_in.model_copy(update={"user_id": current_user.id}))
    await invalidate_entity_cache("students", str(current_user.id))
    return result


@router.get("/students/{id}", response_model=Student)
async def read_student(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_student_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Student not found")
    return item


@router.put("/students/{id}", response_model=Student)
async def update_student(
    id: UUID,
    item_in: StudentUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_student_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Student not found")
    return item


@router.delete("/students/{id}", response_model=bool)
async def delete_student(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_student_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Student not found")
    return success


@router.get("/enrollments/", response_model=List[Enrollment])
async def read_enrollments(
    skip: int = 0,
    limit: int = 100,
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    return await service.repository.get_all_owned(
        current_user.id, skip=skip, limit=limit, school_profile_id=school_profile_id
    )


@router.post(
    "/enrollments/",
    response_model=Enrollment,
    status_code=status.HTTP_201_CREATED,
)
async def create_enrollment(
    item_in: EnrollmentCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    return await service.create(item_in.model_copy(update={"user_id": current_user.id}))


@router.get("/enrollments/{id}", response_model=Enrollment)
async def read_enrollment(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Enrollment not found")
    return item


@router.put("/enrollments/{id}", response_model=Enrollment)
async def update_enrollment(
    id: UUID,
    item_in: EnrollmentUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Enrollment not found")
    return item


@router.delete("/enrollments/{id}", response_model=bool)
async def delete_enrollment(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Enrollment not found")
    return success


@router.get("/reports/", response_model=List[Report])
async def read_reports(
    skip: int = 0,
    limit: int = 100,
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_report_service),
) -> Any:
    return await service.repository.get_all_owned(
        current_user.id, skip=skip, limit=limit, school_profile_id=school_profile_id
    )


@router.post("/reports/", response_model=Report, status_code=status.HTTP_201_CREATED)
async def create_report(
    item_in: ReportCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_report_service),
) -> Any:
    return await service.create(item_in.model_copy(update={"user_id": current_user.id}))


@router.get("/reports/{id}", response_model=Report)
async def read_report(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_report_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Report not found")
    return item


@router.put("/reports/{id}", response_model=Report)
async def update_report(
    id: UUID,
    item_in: ReportUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_report_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Report not found")
    return item


@router.delete("/reports/{id}", response_model=bool)
async def delete_report(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_report_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Report not found")
    return success


@router.get("/activities/", response_model=List[Activity])
async def read_activities(
    skip: int = 0,
    limit: int = 100,
    school_profile_id: Optional[UUID] = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_service),
) -> Any:
    return await service.repository.get_all_owned(
        current_user.id, skip=skip, limit=limit, school_profile_id=school_profile_id
    )


@router.post("/activities/", response_model=Activity, status_code=status.HTTP_201_CREATED)
async def create_activity(
    item_in: ActivityCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_service),
) -> Any:
    result = await service.create(item_in.model_copy(update={"user_id": current_user.id}))
    await invalidate_entity_cache("activities", str(current_user.id))
    return result


@router.get("/activities/{id}", response_model=Activity)
async def read_activity(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Activity not found")
    return item


@router.put("/activities/{id}", response_model=Activity)
async def update_activity(
    id: UUID,
    item_in: ActivityUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Activity not found")
    return item


@router.delete("/activities/{id}", response_model=bool)
async def delete_activity(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Activity not found")
    return success


@router.get("/activity-grades/", response_model=List[ActivityGrade])
async def read_activity_grades(
    skip: int = 0,
    limit: int = 100,
    activity_id: UUID = None,
    student_id: UUID = None,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_grade_service),
) -> Any:
    if activity_id:
        return await service.repository.get_by_activity(activity_id, current_user.id)
    if student_id:
        return await service.repository.get_by_student(student_id, current_user.id)
        
    return await service.repository.get_all_owned(current_user.id, skip=skip, limit=limit)


@router.post("/activity-grades/", response_model=ActivityGrade, status_code=status.HTTP_201_CREATED)
async def create_activity_grade(
    item_in: ActivityGradeCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_grade_service),
) -> Any:
    return await service.create(item_in.model_copy(update={"user_id": current_user.id}))


@router.get("/activity-grades/{id}", response_model=ActivityGrade)
async def read_activity_grade(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_grade_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Activity grade not found")
    return item


@router.put("/activity-grades/{id}", response_model=ActivityGrade)
async def update_activity_grade(
    id: UUID,
    item_in: ActivityGradeUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_grade_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Activity grade not found")
    return item


@router.delete("/activity-grades/{id}", response_model=bool)
async def delete_activity_grade(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_activity_grade_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Activity grade not found")
    return success


# ==================== SCHOOL PROFILE ENDPOINTS ====================


@router.get("/school-profiles/", response_model=List[SchoolProfile])
async def read_school_profiles(
    skip: int = 0,
    limit: int = 100,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_school_profile_service),
) -> Any:
    return await service.repository.get_all_owned(current_user.id, skip=skip, limit=limit)


@router.post("/school-profiles/", response_model=SchoolProfile, status_code=status.HTTP_201_CREATED)
async def create_school_profile(
    item_in: SchoolProfileCreate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_school_profile_service),
) -> Any:
    return await service.create(item_in.model_copy(update={"user_id": current_user.id}))


@router.get("/school-profiles/{id}", response_model=SchoolProfile)
async def read_school_profile(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_school_profile_service),
) -> Any:
    item = await service.repository.get_owned(id, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="School profile not found")
    return item


@router.put("/school-profiles/{id}", response_model=SchoolProfile)
async def update_school_profile(
    id: UUID,
    item_in: SchoolProfileUpdate,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_school_profile_service),
) -> Any:
    item = await service.repository.update_owned(id, item_in, current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="School profile not found")
    return item


@router.delete("/school-profiles/{id}", response_model=bool)
async def delete_school_profile(
    id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    service: CrudService = Depends(get_school_profile_service),
) -> Any:
    success = await service.repository.delete_owned(id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="School profile not found")
    return success

