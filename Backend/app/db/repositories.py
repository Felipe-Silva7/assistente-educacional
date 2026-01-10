from __future__ import annotations

from typing import Any, Generic, List, Optional, Protocol, Type, TypeVar
from uuid import UUID

from anyio import to_thread
from supabase import Client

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
    Material,
    MaterialCreate,
    MaterialUpdate,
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
    UserCreateDB,
    UserInDB,
    UserUpdate,
)

T = TypeVar("T")
C = TypeVar("C")
U = TypeVar("U")


class BaseRepository(Protocol[T, C, U]):
    async def get(self, id: UUID) -> Optional[T]: ...

    async def get_all(self, skip: int = 0, limit: int = 100) -> List[T]: ...

    async def create(self, schema: C) -> T: ...

    async def update(self, id: UUID, schema: U) -> Optional[T]: ...

    async def delete(self, id: UUID) -> bool: ...


class SupabaseRepository(Generic[T, C, U], BaseRepository[T, C, U]):
    def __init__(self, client: Client, table_name: str, model: Type[T]) -> None:
        self.client = client
        self.table_name = table_name
        self.model = model

    async def get(self, id: UUID) -> Optional[T]:
        key: Any = str(id)

        def _run():
            return (
                self.client.table(self.table_name)
                .select("*")
                .eq("id", key)
                .limit(1)
                .execute()
            )

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        if not rows:
            return None
        return self.model.model_validate(rows[0])

    async def get_all(self, skip: int = 0, limit: int = 100) -> List[T]:
        start = max(skip, 0)
        end = start + max(limit, 0) - 1

        def _run():
            q = self.client.table(self.table_name).select("*")
            if limit <= 0:
                return q.range(start, start).execute()
            return q.range(start, end).execute()

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        return [self.model.model_validate(r) for r in rows]

    async def create(self, schema: C) -> T:
        payload = schema.model_dump()

        def _run():
            return self.client.table(self.table_name).insert(payload).execute()

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        if not rows:
            raise RuntimeError("Supabase insert returned no rows")
        return self.model.model_validate(rows[0])

    async def update(self, id: UUID, schema: U) -> Optional[T]:
        key: Any = str(id)
        update_data = schema.model_dump(exclude_unset=True)
        if not update_data:
            return await self.get(id)

        def _run():
            return (
                self.client.table(self.table_name)
                .update(update_data)
                .eq("id", key)
                .execute()
            )

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        if not rows:
            return None
        return self.model.model_validate(rows[0])

    async def delete(self, id: UUID) -> bool:
        key: Any = str(id)

        def _run():
            return (
                self.client.table(self.table_name).delete().eq("id", key).execute()
            )

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        return len(rows) > 0


class SupabaseDisciplineRepository(
    SupabaseRepository[Discipline, DisciplineCreate, DisciplineUpdate]
):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="disciplines", model=Discipline)


class SupabaseUnitRepository(SupabaseRepository[Unit, UnitCreate, UnitUpdate]):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="units", model=Unit)


class SupabaseUnitMaterialRepository(
    SupabaseRepository[UnitMaterial, UnitMaterialCreate, UnitMaterialUpdate]
):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="unit_materials", model=UnitMaterial)


class SupabaseMaterialRepository(
    SupabaseRepository[Material, MaterialCreate, MaterialUpdate]
):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="materials", model=Material)


class SupabaseClassRepository(SupabaseRepository[Class, ClassCreate, ClassUpdate]):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="classes", model=Class)


class SupabaseStudentRepository(
    SupabaseRepository[Student, StudentCreate, StudentUpdate]
):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="students", model=Student)


class SupabaseEnrollmentRepository(
    SupabaseRepository[Enrollment, EnrollmentCreate, EnrollmentUpdate]
):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="enrollments", model=Enrollment)


class SupabaseReportRepository(SupabaseRepository[Report, ReportCreate, ReportUpdate]):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="reports", model=Report)


class SupabaseUserRepository(SupabaseRepository[UserInDB, UserCreateDB, UserUpdate]):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="users", model=UserInDB)

    async def get_by_email(self, email: str) -> Optional[UserInDB]:
        def _run():
            return (
                self.client.table(self.table_name)
                .select("*")
                .eq("email", email)
                .limit(1)
                .execute()
            )

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        if not rows:
            return None
        return self.model.model_validate(rows[0])
