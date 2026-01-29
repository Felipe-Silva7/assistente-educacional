from .activity import Activity, ActivityBase, ActivityCreate, ActivityUpdate
from .activity_grade import (
    ActivityGrade,
    ActivityGradeBase,
    ActivityGradeCreate,
    ActivityGradeUpdate,
)
from .analytics import (
    AnalyticsReport,
    OverallStats,
    PerformanceTrend,
    StudentRanking,
    SubjectPerformance,
)
from .ai import (
    GenerateEvaluationRequest,
    GenerateLessonRequest,
    GenerateSlidesRequest,
)
from .class_schema import Class, ClassBase, ClassCreate, ClassUpdate
from .dashboard import (
    DashboardOverview,
    DashboardStats,
    RecentActivity,
    TopClass,
)
from .discipline import (
    Discipline,
    DisciplineBase,
    DisciplineCreate,
    DisciplineUpdate,
)
from .enrollment import Enrollment, EnrollmentBase, EnrollmentCreate, EnrollmentUpdate
from .material import Material, MaterialBase, MaterialCreate, MaterialUpdate
from .report import Report, ReportBase, ReportCreate, ReportUpdate
from .school_profile import (
    SchoolProfile,
    SchoolProfileBase,
    SchoolProfileCreate,
    SchoolProfileUpdate,
)
from .student import Student, StudentBase, StudentCreate, StudentUpdate
from .token import Token
from .unit import Unit, UnitBase, UnitCreate, UnitUpdate
from .unit_material import (
    UnitMaterial,
    UnitMaterialBase,
    UnitMaterialCreate,
    UnitMaterialUpdate,
)
from .user import (
    UserBase,
    UserCreate,
    UserCreateDB,
    UserInDB,
    UserProfileUpdate,
    UserPublic,
    UserUpdate,
)
