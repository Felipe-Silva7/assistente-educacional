from typing import Any, List
from uuid import UUID

from app.api.deps import (
    get_class_service,
    get_discipline_service,
    get_enrollment_service,
    get_report_service,
    get_student_service,
    get_unit_material_service,
    get_unit_service,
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
)
from app.services.crud_service import CrudService
from fastapi import APIRouter, Depends, HTTPException, status

router = APIRouter()


@router.get("/disciplines/", response_model=List[Discipline])
async def read_disciplines(
    skip: int = 0,
    limit: int = 100,
    service: CrudService = Depends(get_discipline_service),
) -> Any:
    return await service.list(skip=skip, limit=limit)


@router.post(
    "/disciplines/", response_model=Discipline, status_code=status.HTTP_201_CREATED
)
async def create_discipline(
    item_in: DisciplineCreate,
    service: CrudService = Depends(get_discipline_service),
) -> Any:
    return await service.create(item_in)


@router.get("/disciplines/{id}", response_model=Discipline)
async def read_discipline(
    id: UUID,
    service: CrudService = Depends(get_discipline_service),
) -> Any:
    item = await service.get(id)
    if not item:
        raise HTTPException(status_code=404, detail="Discipline not found")
    return item


@router.put("/disciplines/{id}", response_model=Discipline)
async def update_discipline(
    id: UUID,
    item_in: DisciplineUpdate,
    service: CrudService = Depends(get_discipline_service),
) -> Any:
    item = await service.update(id, item_in)
    if not item:
        raise HTTPException(status_code=404, detail="Discipline not found")
    return item


@router.delete("/disciplines/{id}", response_model=bool)
async def delete_discipline(
    id: UUID,
    service: CrudService = Depends(get_discipline_service),
) -> Any:
    success = await service.delete(id)
    if not success:
        raise HTTPException(status_code=404, detail="Discipline not found")
    return success


@router.get("/units/", response_model=List[Unit])
async def read_units(
    skip: int = 0,
    limit: int = 100,
    service: CrudService = Depends(get_unit_service),
) -> Any:
    return await service.list(skip=skip, limit=limit)


@router.post("/units/", response_model=Unit, status_code=status.HTTP_201_CREATED)
async def create_unit(
    item_in: UnitCreate,
    service: CrudService = Depends(get_unit_service),
) -> Any:
    return await service.create(item_in)


@router.get("/units/{id}", response_model=Unit)
async def read_unit(
    id: UUID,
    service: CrudService = Depends(get_unit_service),
) -> Any:
    item = await service.get(id)
    if not item:
        raise HTTPException(status_code=404, detail="Unit not found")
    return item


@router.put("/units/{id}", response_model=Unit)
async def update_unit(
    id: UUID,
    item_in: UnitUpdate,
    service: CrudService = Depends(get_unit_service),
) -> Any:
    item = await service.update(id, item_in)
    if not item:
        raise HTTPException(status_code=404, detail="Unit not found")
    return item


@router.delete("/units/{id}", response_model=bool)
async def delete_unit(
    id: UUID,
    service: CrudService = Depends(get_unit_service),
) -> Any:
    success = await service.delete(id)
    if not success:
        raise HTTPException(status_code=404, detail="Unit not found")
    return success


@router.get("/unit-materials/", response_model=List[UnitMaterial])
async def read_unit_materials(
    skip: int = 0,
    limit: int = 100,
    service: CrudService = Depends(get_unit_material_service),
) -> Any:
    return await service.list(skip=skip, limit=limit)


@router.post(
    "/unit-materials/",
    response_model=UnitMaterial,
    status_code=status.HTTP_201_CREATED,
)
async def create_unit_material(
    item_in: UnitMaterialCreate,
    service: CrudService = Depends(get_unit_material_service),
) -> Any:
    return await service.create(item_in)


@router.get("/unit-materials/{id}", response_model=UnitMaterial)
async def read_unit_material(
    id: UUID,
    service: CrudService = Depends(get_unit_material_service),
) -> Any:
    item = await service.get(id)
    if not item:
        raise HTTPException(status_code=404, detail="Unit material not found")
    return item


@router.put("/unit-materials/{id}", response_model=UnitMaterial)
async def update_unit_material(
    id: UUID,
    item_in: UnitMaterialUpdate,
    service: CrudService = Depends(get_unit_material_service),
) -> Any:
    item = await service.update(id, item_in)
    if not item:
        raise HTTPException(status_code=404, detail="Unit material not found")
    return item


@router.delete("/unit-materials/{id}", response_model=bool)
async def delete_unit_material(
    id: UUID,
    service: CrudService = Depends(get_unit_material_service),
) -> Any:
    success = await service.delete(id)
    if not success:
        raise HTTPException(status_code=404, detail="Unit material not found")
    return success


@router.get("/classes/", response_model=List[Class])
async def read_classes(
    skip: int = 0,
    limit: int = 100,
    service: CrudService = Depends(get_class_service),
) -> Any:
    return await service.list(skip=skip, limit=limit)


@router.post("/classes/", response_model=Class, status_code=status.HTTP_201_CREATED)
async def create_class(
    item_in: ClassCreate,
    service: CrudService = Depends(get_class_service),
) -> Any:
    return await service.create(item_in)


@router.get("/classes/{id}", response_model=Class)
async def read_class(
    id: UUID,
    service: CrudService = Depends(get_class_service),
) -> Any:
    item = await service.get(id)
    if not item:
        raise HTTPException(status_code=404, detail="Class not found")
    return item


@router.put("/classes/{id}", response_model=Class)
async def update_class(
    id: UUID,
    item_in: ClassUpdate,
    service: CrudService = Depends(get_class_service),
) -> Any:
    item = await service.update(id, item_in)
    if not item:
        raise HTTPException(status_code=404, detail="Class not found")
    return item


@router.delete("/classes/{id}", response_model=bool)
async def delete_class(
    id: UUID,
    service: CrudService = Depends(get_class_service),
) -> Any:
    success = await service.delete(id)
    if not success:
        raise HTTPException(status_code=404, detail="Class not found")
    return success


@router.get("/students/", response_model=List[Student])
async def read_students(
    skip: int = 0,
    limit: int = 100,
    service: CrudService = Depends(get_student_service),
) -> Any:
    return await service.list(skip=skip, limit=limit)


@router.post("/students/", response_model=Student, status_code=status.HTTP_201_CREATED)
async def create_student(
    item_in: StudentCreate,
    service: CrudService = Depends(get_student_service),
) -> Any:
    return await service.create(item_in)


@router.get("/students/{id}", response_model=Student)
async def read_student(
    id: UUID,
    service: CrudService = Depends(get_student_service),
) -> Any:
    item = await service.get(id)
    if not item:
        raise HTTPException(status_code=404, detail="Student not found")
    return item


@router.put("/students/{id}", response_model=Student)
async def update_student(
    id: UUID,
    item_in: StudentUpdate,
    service: CrudService = Depends(get_student_service),
) -> Any:
    item = await service.update(id, item_in)
    if not item:
        raise HTTPException(status_code=404, detail="Student not found")
    return item


@router.delete("/students/{id}", response_model=bool)
async def delete_student(
    id: UUID,
    service: CrudService = Depends(get_student_service),
) -> Any:
    success = await service.delete(id)
    if not success:
        raise HTTPException(status_code=404, detail="Student not found")
    return success


@router.get("/enrollments/", response_model=List[Enrollment])
async def read_enrollments(
    skip: int = 0,
    limit: int = 100,
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    return await service.list(skip=skip, limit=limit)


@router.post(
    "/enrollments/",
    response_model=Enrollment,
    status_code=status.HTTP_201_CREATED,
)
async def create_enrollment(
    item_in: EnrollmentCreate,
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    return await service.create(item_in)


@router.get("/enrollments/{id}", response_model=Enrollment)
async def read_enrollment(
    id: UUID,
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    item = await service.get(id)
    if not item:
        raise HTTPException(status_code=404, detail="Enrollment not found")
    return item


@router.put("/enrollments/{id}", response_model=Enrollment)
async def update_enrollment(
    id: UUID,
    item_in: EnrollmentUpdate,
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    item = await service.update(id, item_in)
    if not item:
        raise HTTPException(status_code=404, detail="Enrollment not found")
    return item


@router.delete("/enrollments/{id}", response_model=bool)
async def delete_enrollment(
    id: UUID,
    service: CrudService = Depends(get_enrollment_service),
) -> Any:
    success = await service.delete(id)
    if not success:
        raise HTTPException(status_code=404, detail="Enrollment not found")
    return success


@router.get("/reports/", response_model=List[Report])
async def read_reports(
    skip: int = 0,
    limit: int = 100,
    service: CrudService = Depends(get_report_service),
) -> Any:
    return await service.list(skip=skip, limit=limit)


@router.post("/reports/", response_model=Report, status_code=status.HTTP_201_CREATED)
async def create_report(
    item_in: ReportCreate,
    service: CrudService = Depends(get_report_service),
) -> Any:
    return await service.create(item_in)


@router.get("/reports/{id}", response_model=Report)
async def read_report(
    id: UUID,
    service: CrudService = Depends(get_report_service),
) -> Any:
    item = await service.get(id)
    if not item:
        raise HTTPException(status_code=404, detail="Report not found")
    return item


@router.put("/reports/{id}", response_model=Report)
async def update_report(
    id: UUID,
    item_in: ReportUpdate,
    service: CrudService = Depends(get_report_service),
) -> Any:
    item = await service.update(id, item_in)
    if not item:
        raise HTTPException(status_code=404, detail="Report not found")
    return item


@router.delete("/reports/{id}", response_model=bool)
async def delete_report(
    id: UUID,
    service: CrudService = Depends(get_report_service),
) -> Any:
    success = await service.delete(id)
    if not success:
        raise HTTPException(status_code=404, detail="Report not found")
    return success
