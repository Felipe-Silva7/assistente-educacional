from __future__ import annotations

import re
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
    Activity,
    ActivityCreate,
    ActivityUpdate,
    ActivityGrade,
    ActivityGradeCreate,
    ActivityGradeUpdate,
    SchoolProfile,
    SchoolProfileCreate,
    SchoolProfileUpdate,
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

    async def count(self, user_id: Optional[UUID] = None, school_profile_id: Optional[UUID] = None) -> int: ...


class SupabaseRepository(Generic[T, C, U], BaseRepository[T, C, U]):
    def __init__(self, client: Client, table_name: str, model: Type[T]) -> None:
        self.client = client
        self.table_name = table_name
        self.model = model

    async def count(self, user_id: Optional[UUID] = None, school_profile_id: Optional[UUID] = None) -> int:
        def _run():
            q = self.client.table(self.table_name).select("*", count="exact", head=True)
            if user_id:
                q = q.eq("user_id", str(user_id))
            if school_profile_id:
                q = q.eq("school_profile_id", str(school_profile_id))
            return q.execute()

        resp = await to_thread.run_sync(_run)
        return resp.count or 0

    async def get_dashboard_rpc(self, user_id: UUID, school_profile_id: Optional[UUID] = None) -> Any:
        def _run():
            params = {"p_user_id": str(user_id)}
            if school_profile_id:
                params["p_school_profile_id"] = str(school_profile_id)
            return self.client.rpc("get_dashboard_overview", params).execute()

        resp = await to_thread.run_sync(_run)
        return resp.data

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

    async def get_all_owned(
        self,
        user_id: UUID,
        skip: int = 0,
        limit: int = 100,
        school_profile_id: Optional[UUID] = None,
    ) -> List[T]:
        start = max(skip, 0)
        end = start + max(limit, 0) - 1

        def _run():
            q = self.client.table(self.table_name).select("*").eq("user_id", str(user_id))
            if school_profile_id:
                q = q.eq("school_profile_id", str(school_profile_id))

            if limit <= 0:
                return q.range(start, start).execute()
            return q.range(start, end).execute()

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        return [self.model.model_validate(r) for r in rows]

    async def get_owned(self, id: UUID, user_id: UUID) -> Optional[T]:
        key: Any = str(id)

        def _run():
            return (
                self.client.table(self.table_name)
                .select("*")
                .eq("id", key)
                .eq("user_id", str(user_id))
                .limit(1)
                .execute()
            )

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        if not rows:
            return None
        return self.model.model_validate(rows[0])

    async def update_owned(self, id: UUID, schema: U, user_id: UUID) -> Optional[T]:
        key: Any = str(id)
        update_data = schema.model_dump(mode="json", exclude_unset=True, exclude_none=True)
        if not update_data:
            return await self.get_owned(id, user_id)

        def _run():
            return (
                self.client.table(self.table_name)
                .update(update_data)
                .eq("id", key)
                .eq("user_id", str(user_id))
                .execute()
            )

        try:
            resp = await to_thread.run_sync(_run)
        except Exception as e:
            code = getattr(e, "code", None) or getattr(getattr(e, "args", [None])[0], "code", None)
            message = getattr(e, "message", None)
            if hasattr(e, "args") and e.args and isinstance(e.args[0], dict):
                code = e.args[0].get("code") or code
                message = e.args[0].get("message") or message

            if code == "PGRST204" and isinstance(message, str):
                match = re.search(r"Could not find the '([^']+)' column", message)
                missing_col = match.group(1) if match else None
                if missing_col and missing_col in update_data and missing_col not in {"id", "user_id"}:
                    update_data.pop(missing_col, None)
                    resp = await to_thread.run_sync(_run)
                else:
                    raise
            else:
                raise
        rows = resp.data or []
        if not rows:
            return None
        return self.model.model_validate(rows[0])

    async def delete_owned(self, id: UUID, user_id: UUID) -> bool:
        key: Any = str(id)

        def _run():
            return (
                self.client.table(self.table_name)
                .delete()
                .eq("id", key)
                .eq("user_id", str(user_id))
                .execute()
            )

        await to_thread.run_sync(_run)
        return True

    async def create(self, schema: C) -> T:
        payload = schema.model_dump(mode="json", exclude_none=True)

        def _run():
            return self.client.table(self.table_name).insert(payload).execute()

        try:
            resp = await to_thread.run_sync(_run)
        except Exception as e:
            code = getattr(e, "code", None) or getattr(getattr(e, "args", [None])[0], "code", None)
            message = getattr(e, "message", None)
            if hasattr(e, "args") and e.args and isinstance(e.args[0], dict):
                code = e.args[0].get("code") or code
                message = e.args[0].get("message") or message

            if code == "PGRST204" and isinstance(message, str):
                match = re.search(r"Could not find the '([^']+)' column", message)
                missing_col = match.group(1) if match else None
                if missing_col and missing_col in payload and missing_col not in {"id", "user_id"}:
                    payload.pop(missing_col, None)
                    resp = await to_thread.run_sync(_run)
                else:
                    raise
            else:
                raise
        rows = resp.data or []
        if not rows:
            raise RuntimeError("Supabase insert returned no rows")
        return self.model.model_validate(rows[0])

    async def update(self, id: UUID, schema: U) -> Optional[T]:
        key: Any = str(id)
        update_data = schema.model_dump(mode="json", exclude_unset=True)
        if not update_data:
            return await self.get(id)

        def _run():
            return (
                self.client.table(self.table_name)
                .update(update_data)
                .eq("id", key)
                .execute()
            )

        try:
            resp = await to_thread.run_sync(_run)
        except Exception as e:
            code = getattr(e, "code", None) or getattr(getattr(e, "args", [None])[0], "code", None)
            message = getattr(e, "message", None)
            if hasattr(e, "args") and e.args and isinstance(e.args[0], dict):
                code = e.args[0].get("code") or code
                message = e.args[0].get("message") or message

            if code == "PGRST204" and isinstance(message, str):
                match = re.search(r"Could not find the '([^']+)' column", message)
                missing_col = match.group(1) if match else None
                if missing_col and missing_col in update_data and missing_col not in {"id", "user_id"}:
                    update_data.pop(missing_col, None)
                    resp = await to_thread.run_sync(_run)
                else:
                    raise
            else:
                raise
        rows = resp.data or []
        if not rows:
            return None
        return self.model.model_validate(rows[0])

    async def delete(self, id: UUID) -> bool:
        await to_thread.run_sync(
            lambda: self.client.table(self.table_name).delete().eq("id", str(id)).execute()
        )
        return True


class ActivityGradesRepository(
    SupabaseRepository[ActivityGrade, ActivityGradeCreate, ActivityGradeUpdate]
):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="activity_grades", model=ActivityGrade)

    async def get_by_activity(self, activity_id: UUID, user_id: UUID) -> List[ActivityGrade]:
        def _run():
            return (
                self.client.table(self.table_name)
                .select("*")
                .eq("activity_id", str(activity_id))
                .eq("user_id", str(user_id))
                .execute()
            )

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        return [self.model.model_validate(item) for item in rows]

    async def get_by_student(self, student_id: UUID, user_id: UUID) -> List[ActivityGrade]:
        def _run():
            return (
                self.client.table(self.table_name)
                .select("*")
                .eq("student_id", str(student_id))
                .eq("user_id", str(user_id))
                .execute()
            )

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        return [self.model.model_validate(item) for item in rows]
    
    async def get_by_activities_batch(self, activity_ids: List[UUID], user_id: UUID) -> dict[UUID, List[ActivityGrade]]:
        """
        Fetch grades for multiple activities in a single query.
        Returns a dict mapping activity_id to list of grades.
        """
        if not activity_ids:
            return {}
        
        def _run():
            return (
                self.client.table(self.table_name)
                .select("*")
                .in_("activity_id", [str(aid) for aid in activity_ids])
                .eq("user_id", str(user_id))
                .execute()
            )

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        
        # Group by activity_id
        result: dict[UUID, List[ActivityGrade]] = {}
        for row in rows:
            grade = self.model.model_validate(row)
            activity_id = grade.activity_id
            if activity_id not in result:
                result[activity_id] = []
            result[activity_id].append(grade)
        
        return result

    async def count_submissions(self, user_id: UUID, school_profile_id: Optional[UUID] = None) -> int:
        """
        Count total number of submissions (grades with status 'submitted' or 'graded').
        """
        def _run():
            q = self.client.table(self.table_name).select("*", count="exact", head=True).eq("user_id", str(user_id))
            if school_profile_id:
                q = q.eq("school_profile_id", str(school_profile_id))
            q = q.in_("status", ["submitted", "graded"])
            return q.execute()

        resp = await to_thread.run_sync(_run)
        return resp.count or 0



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
    
    async def get_enrollment_counts_by_class(
        self, user_id: UUID, class_ids: Optional[List[UUID]] = None, school_profile_id: Optional[UUID] = None
    ) -> dict[UUID, int]:
        """
        Get enrollment counts grouped by class_id.
        Returns a dict mapping class_id to count.
        """
        def _run():
            q = self.client.table(self.table_name).select("class_id").eq("user_id", str(user_id))
            if school_profile_id:
                q = q.eq("school_profile_id", str(school_profile_id))
            if class_ids:
                q = q.in_("class_id", [str(cid) for cid in class_ids])
            return q.execute()

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        
        # Count enrollments per class
        counts: dict[UUID, int] = {}
        for row in rows:
            class_id = UUID(row["class_id"])
            counts[class_id] = counts.get(class_id, 0) + 1
        
        return counts



class SupabaseReportRepository(SupabaseRepository[Report, ReportCreate, ReportUpdate]):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="reports", model=Report)


class SupabaseActivityRepository(
    SupabaseRepository[Activity, ActivityCreate, ActivityUpdate]
):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="activities", model=Activity)
        
    async def get_recent_owned(self, user_id: UUID, limit: int = 5, school_profile_id: Optional[UUID] = None) -> List[Activity]:
        def _run():
            q = self.client.table(self.table_name).select("*").eq("user_id", str(user_id))
            if school_profile_id:
                q = q.eq("school_profile_id", str(school_profile_id))
            return q.order("due_date", desc=True).limit(limit).execute()

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        return [self.model.model_validate(r) for r in rows]

    async def get_all_class_ids(self, user_id: UUID, school_profile_id: Optional[UUID] = None) -> List[UUID]:
        def _run():
            q = self.client.table(self.table_name).select("class_id").eq("user_id", str(user_id))
            if school_profile_id:
                q = q.eq("school_profile_id", str(school_profile_id))
            return q.execute()

        resp = await to_thread.run_sync(_run)
        rows = resp.data or []
        return [UUID(r["class_id"]) for r in rows]


class SupabaseSchoolProfileRepository(
    SupabaseRepository[SchoolProfile, SchoolProfileCreate, SchoolProfileUpdate]
):
    def __init__(self, client: Client) -> None:
        super().__init__(client=client, table_name="school_profiles", model=SchoolProfile)


__all__ = [
    "BaseRepository",
    "SupabaseRepository",
    "SupabaseDisciplineRepository",
    "SupabaseUnitRepository",
    "SupabaseUnitMaterialRepository",
    "SupabaseMaterialRepository",
    "SupabaseClassRepository",
    "SupabaseStudentRepository",
    "SupabaseEnrollmentRepository",
    "SupabaseReportRepository",
    "SupabaseActivityRepository",
    "SupabaseSchoolProfileRepository",
]
