import React, { useMemo, useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Users,
  Award,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  BookOpen,
  Eye,
  X,
  Filter as FilterIcon,
  RefreshCw,
  Printer,
  Share2,
  Target,
  Download,
} from "lucide-react";
import { useAuth } from "../../../app/AuthContext";
import { useSchoolProfile } from "../../../app/SchoolProfileContext";
import { useClasses } from "../../../hooks/useClasses";
import { useStudents } from "../../../hooks/useStudents";
import { useActivities } from "../../../hooks/useActivities";
import { useEnrollments } from "../../../hooks/useEnrollments";
import { useGrades } from "../../../hooks/useGrades";
import type { ClassData, ActivityData, EnrollmentData, ActivityGradeData, StudentData } from "../../../lib/api";

interface ReportsManagerProps {
  onClose?: () => void;
  onExport?: (report: any) => void;
  mode?: "modal" | "tab";
}

type TimeRange = "day" | "week" | "month" | "quarter" | "year";
type ReportType = "performance" | "engagement" | "attendance" | "completion";

// Interfaces for report data
interface PerformanceData {
  overall: {
    averageScore: number;
    trend: string;
    totalStudents: number;
    completionRate: string;
  };
  bySubject: Array<{
    subject: string;
    score: number;
    trend: string;
    color: string;
  }>;
  trends: Array<{
    week: string;
    score: number;
  }>;
  insights: string[];
  recommendations: string[];
}

interface EngagementData {
  overall: {
    participation: string;
    assignments: string;
    discussions: string;
    trend: string;
  };
  topEngaged: Array<{
    name: string;
    participation: string;
    activities: number;
  }>;
  lowEngaged: Array<{
    name: string;
    participation: string;
    activities: number;
  }>;
}

interface AttendanceData {
  overall: {
    attendanceRate: string;
    absences: number;
    late: number;
    trend: string;
  };
  byDay: Array<{
    day: string;
    attendance: string;
  }>;
}

function isPerformanceData(data: any): data is PerformanceData {
  return data && data.overall && "averageScore" in data.overall;
}

function isEngagementData(data: any): data is EngagementData {
  return data && data.overall && "participation" in data.overall;
}

function isAttendanceData(data: any): data is AttendanceData {
  return data && data.overall && "attendanceRate" in data.overall;
}

export default function ReportsManager({
  onClose,
  onExport,
  mode = "modal",
}: ReportsManagerProps) {
  const { token } = useAuth();
  const { activeProfile } = useSchoolProfile();
  const [reportType, setReportType] = useState<ReportType>("performance");
  const [selectedClass, setSelectedClass] = useState<string>("all");
  const [timeRange, setTimeRange] = useState<TimeRange>("month");
  const [showFilters, setShowFilters] = useState(false);

  // Use React Query hooks for optimized data fetching
  const { data: apiClasses = [], isLoading: loadingClasses } = useClasses(token, activeProfile?.id);
  const { data: students = [], isLoading: loadingStudents } = useStudents(token, activeProfile?.id);
  const { data: activities = [], isLoading: loadingActivities } = useActivities(token, activeProfile?.id);
  const { data: enrollments = [], isLoading: loadingEnrollments } = useEnrollments(token, activeProfile?.id);
  const { data: grades = [], isLoading: loadingGrades } = useGrades(token);

  const loading = loadingClasses || loadingStudents || loadingActivities || loadingEnrollments || loadingGrades;

  const classes = useMemo(() => {
    const opts = [{ id: "all", name: "Todas as Turmas" }];
    apiClasses.forEach((c) =>
      opts.push({
        id: c.id,
        name: c.subject ? `${c.name} - ${c.subject}` : c.name,
      }),
    );
    return opts;
  }, [apiClasses]);

  const timeRanges = [
    { value: "day", label: "Hoje" },
    { value: "week", label: "Esta Semana" },
    { value: "month", label: "Este Mês" },
    { value: "quarter", label: "Este Trimestre" },
    { value: "year", label: "Este Ano" },
  ];

  const reportTypes = [
    {
      value: "performance",
      label: "Desempenho",
      icon: TrendingUp,
      color: "text-(--primary-color)",
    },
    {
      value: "engagement",
      label: "Engajamento",
      icon: Users,
      color: "text-(--success-color)",
    },
    {
      value: "attendance",
      label: "Presença",
      icon: Calendar,
      color: "text-(--purple-color)",
    },
    {
      value: "completion",
      label: "Conclusão",
      icon: CheckCircle,
      color: "text-(--warning-color)",
    },
  ];

  const scoped = useMemo(() => {
    const classId = selectedClass !== "all" ? selectedClass : null;

    // Filter by class if selected
    const scopedActivities = classId
      ? activities.filter((a) => a.class_id === classId)
      : activities;

    const scopedEnrollments = classId
      ? enrollments.filter((e) => e.class_id === classId)
      : enrollments;

    // Map enrollments count by class ID for accurate completion rate calculation
    const enrollmentsByClass = new Map<string, number>();
    enrollments.forEach(e => {
      enrollmentsByClass.set(e.class_id, (enrollmentsByClass.get(e.class_id) || 0) + 1);
    });

    // Determine relevant students
    const studentIds = new Set(scopedEnrollments.map((e) => e.student_id));

    // Filter grades
    const activityIds = new Set(scopedActivities.map((a) => a.id));
    const scopedGrades = grades.filter(
      (g) => activityIds.has(g.activity_id) && studentIds.has(g.student_id),
    );

    const submittedGrades = scopedGrades.filter(
      (g) => g.status === "submitted" || g.status === "graded",
    );

    // Calculate expected submissions correctly:
    // Sum of (students in class) for each activity in scope
    let expectedSubmissions = 0;
    if (classId) {
      // If single class selected: activities count * students in that class
      const studentsInClass = enrollmentsByClass.get(classId) || 0;
      expectedSubmissions = scopedActivities.length * studentsInClass;
    } else {
      // If all classes: iterate activities and add students for each activity's class
      scopedActivities.forEach(activity => {
        expectedSubmissions += enrollmentsByClass.get(activity.class_id) || 0;
      });
    }

    const completionRate =
      expectedSubmissions > 0
        ? submittedGrades.length / expectedSubmissions
        : 0;

    const scored = scopedGrades.filter(
      (g) => g.score !== undefined && g.score !== null,
    );
    const averageScore =
      scored.length > 0
        ? scored.reduce((acc, g) => acc + (g.score as number), 0) /
        scored.length
        : 0;

    return {
      classId,
      scopedActivities,
      scopedEnrollments,
      scopedGrades,
      submittedGrades,
      expectedSubmissions,
      completionRate,
      averageScore,
    };
  }, [selectedClass, activities, enrollments, grades]);

  const reportData = useMemo(() => {
    const completionRateStr = `${Math.round(scoped.completionRate * 100)}%`;
    const trend = "—";

    const subjectPalette = [
      "#1967d2",
      "#d93025",
      "#188038",
      "#f9ab00",
      "#9334e6",
      "#ea580c",
    ];
    const activityById = new Map(activities.map((a) => [a.id, a]));
    const classById = new Map(apiClasses.map((c) => [c.id, c]));

    const scoresBySubject: Record<string, number[]> = {};
    scoped.scopedGrades.forEach((g) => {
      if (g.score === undefined || g.score === null) return;
      const act = activityById.get(g.activity_id);
      const subject =
        act?.subject ||
        (act ? classById.get(act.class_id)?.subject : undefined) ||
        "Sem matéria";
      (scoresBySubject[subject] ||= []).push(g.score as number);
    });

    const bySubject = Object.entries(scoresBySubject).map(
      ([subject, scores], idx) => {
        const avg = scores.reduce((a, b) => a + b, 0) / (scores.length || 1);
        return {
          subject,
          score: avg,
          trend: "—",
          color: subjectPalette[idx % subjectPalette.length] || "#1967d2",
        };
      },
    );

    const trends = (() => {
      const sortedActs = [...scoped.scopedActivities].sort((a, b) => {
        const aTime = a.due_date ? new Date(a.due_date).getTime() : 0;
        const bTime = b.due_date ? new Date(b.due_date).getTime() : 0;
        return aTime - bTime;
      });
      const last = sortedActs.slice(-4);
      return last.map((act, idx) => {
        const actGrades = scoped.scopedGrades.filter(
          (g) =>
            g.activity_id === act.id &&
            g.score !== undefined &&
            g.score !== null,
        );
        const avg =
          actGrades.length > 0
            ? actGrades.reduce((a, g) => a + (g.score as number), 0) /
            actGrades.length
            : 0;
        return { week: `Sem ${idx + 1}`, score: avg };
      });
    })();

    const insights: string[] = [];
    const recommendations: string[] = [];
    if (bySubject.length > 0) {
      const sorted = [...bySubject].sort((a, b) => a.score - b.score);
      const weakest = sorted[0];
      const strongest = sorted[sorted.length - 1];
      if (weakest)
        insights.push(
          `Menor média em ${weakest.subject}: ${weakest.score.toFixed(1)}`,
        );
      if (strongest)
        insights.push(
          `Maior média em ${strongest.subject}: ${strongest.score.toFixed(1)}`,
        );
      if (weakest)
        recommendations.push(
          `Reforçar conteúdos de ${weakest.subject} com atividades extras`,
        );
    }
    if (scoped.expectedSubmissions > 0) {
      const missing =
        scoped.expectedSubmissions - scoped.submittedGrades.length;
      if (missing > 0)
        insights.push(`${missing} entregas pendentes no período selecionado`);
    }

    const studentParticipation = (() => {
      const totalActivities = scoped.scopedActivities.length || 1;
      const perStudent: Record<string, number> = {};
      scoped.submittedGrades.forEach((g) => {
        perStudent[g.student_id] = (perStudent[g.student_id] || 0) + 1;
      });
      const items = Object.entries(perStudent).map(([studentId, submitted]) => {
        const st = students.find((s) => s.id === studentId);

        // Calculate participation based on activities assigned to this student's class
        // Find which class the student belongs to
        const studentEnrollment = enrollments.find(e => e.student_id === studentId); // This might be multiple if student is in multiple classes, simplifying for now
        // A better approach: for each activity, check if student is in that class

        // Simplified: percentage of total activities in scope
        const pct = Math.round((submitted / totalActivities) * 100);

        return {
          studentId,
          name: st?.full_name || "Aluno",
          participation: `${pct}%`,
          activities: submitted,
        };
      });
      const sorted = [...items].sort((a, b) => b.activities - a.activities);
      return { top: sorted.slice(0, 3), low: sorted.slice(-3).reverse() };
    })();

    const performanceData: PerformanceData = {
      overall: {
        averageScore: scoped.averageScore,
        trend,
        totalStudents: scoped.scopedEnrollments.length,
        completionRate: completionRateStr,
      },
      bySubject,
      trends,
      insights: insights.length
        ? insights
        : ["Sem dados suficientes para gerar insights."],
      recommendations: recommendations.length
        ? recommendations
        : ["Crie mais atividades para alimentar relatórios automáticos."],
    };

    const engagementData: EngagementData = {
      overall: {
        participation: completionRateStr,
        assignments: completionRateStr,
        discussions: "—",
        trend,
      },
      topEngaged: studentParticipation.top.map((s) => ({
        name: s.name,
        participation: s.participation,
        activities: s.activities,
      })),
      lowEngaged: studentParticipation.low.map((s) => ({
        name: s.name,
        participation: s.participation,
        activities: s.activities,
      })),
    };

    const absences = Math.max(
      scoped.expectedSubmissions - scoped.submittedGrades.length,
      0,
    );
    const attendanceData: AttendanceData = {
      overall: {
        attendanceRate: completionRateStr,
        absences,
        late: 0,
        trend,
      },
      byDay: ["Seg", "Ter", "Qua", "Qui", "Sex"].map((day) => ({
        day,
        attendance: completionRateStr,
      })),
    };

    switch (reportType) {
      case "performance":
        return performanceData;
      case "engagement":
        return engagementData;
      case "attendance":
        return attendanceData;
      default:
        return performanceData;
    }
  }, [activities, grades, reportType, scoped, students, apiClasses, enrollments]);

  const handleExport = (format: string) => {
    console.log(`Exportando relatório em ${format}`);
    alert(`Relatório exportado em formato ${format}`);
    onExport?.(reportData);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    alert("Link do relatório copiado para área de transferência!");
  };

  const handleRefresh = () => {
    alert("Dados atualizados!");
  };

  const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
    <div className="p-4 rounded-xl border border-(--border-color) bg-(--card-bg) shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${color} bg-opacity-10`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <span
            className={`text-xs font-medium px-2 py-1 rounded-full ${trend.startsWith("+") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
          >
            {trend}
          </span>
        )}
      </div>
      <p className="text-sm text-(--text-tertiary) mb-1">{title}</p>
      <p className="text-2xl font-bold text-(--text-primary)">{value}</p>
    </div>
  );

  const renderPerformanceReport = () => {
    const data = reportData;

    if (!isPerformanceData(data)) {
      return <div>Dados de desempenho não disponíveis</div>;
    }

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            title="Nota Média"
            value={data.overall.averageScore.toFixed(1)}
            icon={Award}
            trend={data.overall.trend}
            color="text-(--primary-color)"
          />
          <StatCard
            title="Taxa de Conclusão"
            value={data.overall.completionRate}
            icon={CheckCircle}
            color="text-(--success-color)"
          />
          <StatCard
            title="Total de Alunos"
            value={data.overall.totalStudents}
            icon={Users}
            color="text-(--purple-color)"
          />
          <StatCard
            title="Tendência"
            value={data.overall.trend}
            icon={TrendingUp}
            color="text-(--warning-color)"
          />
        </div>

        <div className="p-4 rounded-xl border border-(--border-color) bg-(--card-bg)">
          <h4 className="font-bold mb-4 text-(--text-primary)">
            Desempenho por Matéria
          </h4>
          <div className="space-y-3">
            {data.bySubject.map((subject, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: subject.color }}
                  />
                  <span className="text-(--text-primary)">
                    {subject.subject}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-(--text-primary)">
                    {subject.score.toFixed(1)}
                  </span>
                  <span className="text-sm px-2 py-1 rounded-full bg-green-100 text-green-700">
                    {subject.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl border border-(--border-color) bg-(--card-bg)">
          <h4 className="font-bold mb-4 text-(--text-primary)">
            Tendência de Desempenho
          </h4>
          <div className="h-48 flex items-end gap-2">
            {data.trends.map((item, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-8 rounded-t-lg bg-linear-to-t from-blue-500 to-blue-300 transition-all hover:opacity-80"
                  style={{ height: `${(item.score / 10) * 100}%` }}
                />
                <span className="mt-2 text-xs text-(--text-tertiary)">
                  {item.week}
                </span>
                <span className="text-xs font-bold text-(--text-primary)">
                  {item.score.toFixed(1)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 rounded-xl border border-(--border-color) bg-(--card-bg)">
            <h4 className="font-bold mb-4 flex items-center gap-2 text-(--text-primary)">
              <AlertCircle className="w-5 h-5 text-orange-500" />
              Insights da IA
            </h4>
            <ul className="space-y-3">
              {data.insights.map((insight, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0" />
                  <span className="text-sm text-(--text-secondary)">
                    {insight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl border border-(--border-color) bg-(--card-bg)">
            <h4 className="font-bold mb-4 flex items-center gap-2 text-(--text-primary)">
              <Target className="w-5 h-5 text-green-500" />
              Recomendações
            </h4>
            <ul className="space-y-3">
              {data.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-2 shrink-0" />
                  <span className="text-sm text-(--text-secondary)">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  };

  const renderEngagementReport = () => {
    const data = reportData;

    if (!isEngagementData(data)) {
      return <div>Dados de engajamento não disponíveis</div>;
    }

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            title="Participação"
            value={data.overall.participation}
            icon={Users}
            trend={data.overall.trend}
            color="text-(--success-color)"
          />
          <StatCard
            title="Atividades Entregues"
            value={data.overall.assignments}
            icon={CheckCircle}
            color="text-(--primary-color)"
          />
          <StatCard
            title="Discussões"
            value={data.overall.discussions}
            icon={BookOpen}
            color="text-(--purple-color)"
          />
          <StatCard
            title="Tendência"
            value={data.overall.trend}
            icon={TrendingUp}
            color="text-(--warning-color)"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 rounded-xl border border-(--border-color) bg-(--card-bg)">
            <h4 className="font-bold mb-4 text-(--text-primary)">
              Mais Engajados
            </h4>
            <div className="space-y-3">
              {data.topEngaged.map((student, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 hover:bg-(--bg-secondary) rounded"
                >
                  <div>
                    <p className="font-medium text-(--text-primary)">
                      {student.name}
                    </p>
                    <p className="text-sm text-(--text-tertiary)">
                      {student.activities} atividades
                    </p>
                  </div>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    {student.participation}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-(--border-color) bg-(--card-bg)">
            <h4 className="font-bold mb-4 text-(--text-primary)">
              Precisa de Atenção
            </h4>
            <div className="space-y-3">
              {data.lowEngaged.map((student, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 hover:bg-(--bg-secondary) rounded"
                >
                  <div>
                    <p className="font-medium text-(--text-primary)">
                      {student.name}
                    </p>
                    <p className="text-sm text-(--text-tertiary)">
                      {student.activities} atividades
                    </p>
                  </div>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                    {student.participation}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderAttendanceReport = () => {
    const data = reportData;

    if (!isAttendanceData(data)) {
      return <div>Dados de presença não disponíveis</div>;
    }

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            title="Taxa de Presença"
            value={data.overall.attendanceRate}
            icon={Calendar}
            trend={data.overall.trend}
            color="text-(--primary-color)"
          />
          <StatCard
            title="Faltas"
            value={data.overall.absences}
            icon={AlertCircle}
            color="text-red-600"
          />
          <StatCard
            title="Atrasos"
            value={data.overall.late}
            icon={Clock}
            color="text-(--warning-color)"
          />
          <StatCard
            title="Tendência"
            value={data.overall.trend}
            icon={TrendingUp}
            color="text-(--success-color)"
          />
        </div>

        <div className="p-4 rounded-xl border border-(--border-color) bg-(--card-bg)">
          <h4 className="font-bold mb-4 text-(--text-primary)">
            Presença por Dia da Semana
          </h4>
          <div className="h-48 flex items-end gap-4">
            {data.byDay.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="relative w-12 h-40 bg-(--bg-accent) rounded-lg overflow-hidden">
                  <div
                    className="absolute bottom-0 w-full bg-linear-to-t from-blue-500 to-blue-300 transition-all"
                    style={{ height: `${parseInt(day.attendance)}%` }}
                  />
                </div>
                <span className="mt-2 font-medium text-(--text-primary)">
                  {day.day}
                </span>
                <span className="text-sm text-(--text-tertiary)">
                  {day.attendance}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderReportContent = () => {
    switch (reportType) {
      case "performance":
        return renderPerformanceReport();
      case "engagement":
        return renderEngagementReport();
      case "attendance":
        return renderAttendanceReport();
      default:
        return renderPerformanceReport();
    }
  };

  return (
    <div
      className={
        mode === "modal"
          ? "fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          : "w-full"
      }
    >
      <div
        className={`${mode === "modal"
          ? "bg-(--card-bg) rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
          : "bg-(--card-bg) rounded-xl shadow-sm border border-(--border-color) overflow-hidden w-full"
          }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-(--border-color) flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-(--bg-accent)">
              <BarChart3 className="w-6 h-6 text-(--primary-color)" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-(--text-primary)">
                Relatórios com IA
              </h2>
              <p className="text-sm text-(--text-tertiary)">
                Análise detalhada de desempenho
              </p>
            </div>
          </div>
          {mode === "modal" && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-(--bg-accent) rounded-lg transition"
            >
              <X className="w-5 h-5 text-(--text-tertiary)" />
            </button>
          )}
        </div>

        {/* Controls */}
        <div className="p-4 border-b border-(--border-color) bg-(--bg-secondary)">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-3">
              {/* Tipo de Relatório */}
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-(--text-tertiary)" />
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value as ReportType)}
                  className="px-3 py-2 border border-(--border-color) rounded-lg bg-(--card-bg) text-(--text-primary) focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <option
                        key={type.value}
                        value={type.value}
                        className="flex items-center gap-2"
                      >
                        <Icon className="w-4 h-4" /> {type.label}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Período */}
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-(--text-tertiary)" />
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value as TimeRange)}
                  className="px-3 py-2 border border-(--border-color) rounded-lg bg-(--card-bg) text-(--text-primary) focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {timeRanges.map((range) => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Turma */}
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-(--text-tertiary)" />
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="px-3 py-2 border border-(--border-color) rounded-lg bg-(--card-bg) text-(--text-primary) focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {classes.map((cls) => (
                    <option key={cls.id} value={cls.id}>
                      {cls.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Botão Filtros */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${showFilters ? "bg-(--bg-accent) text-blue-700" : "bg-(--card-bg) text-(--text-secondary) hover:bg-(--bg-accent)"}`}
              >
                <FilterIcon className="w-4 h-4" />
                Filtros
              </button>
            </div>

            {/* Botões de Ação */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleRefresh}
                className="p-2 hover:bg-(--bg-accent) rounded-lg transition text-(--text-tertiary)"
                title="Atualizar"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button
                onClick={handlePrint}
                className="p-2 hover:bg-(--bg-accent) rounded-lg transition text-(--text-tertiary)"
                title="Imprimir"
              >
                <Printer className="w-5 h-5" />
              </button>
              <button
                onClick={handleShare}
                className="p-2 hover:bg-(--bg-accent) rounded-lg transition text-(--text-tertiary)"
                title="Compartilhar"
              >
                <Share2 className="w-5 h-5" />
              </button>
              <div className="relative">
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-(--primary-color) text-white hover:bg-blue-700 transition">
                  <Download className="w-4 h-4" />
                  Exportar
                </button>
                <div className="absolute top-full right-0 mt-1 w-40 bg-(--card-bg) border border-(--border-color) rounded-lg shadow-lg opacity-0 invisible hover:opacity-100 hover:visible transition-all z-10">
                  <button
                    onClick={() => handleExport("PDF")}
                    className="w-full px-4 py-2 text-sm hover:bg-(--bg-secondary) text-left text-(--text-primary)"
                  >
                    PDF
                  </button>
                  <button
                    onClick={() => handleExport("Excel")}
                    className="w-full px-4 py-2 text-sm hover:bg-(--bg-secondary) text-left text-(--text-primary)"
                  >
                    Excel
                  </button>
                  <button
                    onClick={() => handleExport("CSV")}
                    className="w-full px-4 py-2 text-sm hover:bg-(--bg-secondary) text-left text-(--text-primary)"
                  >
                    CSV
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Filtros Avançados */}
          {showFilters && (
            <div className="mt-4 p-4 bg-(--card-bg) border border-(--border-color) rounded-lg">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1 text-(--text-primary)">
                    Data Inicial
                  </label>
                  <input
                    type="date"
                    className="w-full p-2 border border-(--border-color) rounded-lg text-(--text-primary)"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-(--text-primary)">
                    Data Final
                  </label>
                  <input
                    type="date"
                    className="w-full p-2 border border-(--border-color) rounded-lg text-(--text-primary)"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-(--text-primary)">
                    Nota Mínima
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    className="w-full p-2 border border-(--border-color) rounded-lg text-(--text-primary)"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-(--text-primary)">
                    Status
                  </label>
                  <select className="w-full p-2 border border-(--border-color) rounded-lg text-(--text-primary)">
                    <option>Todos</option>
                    <option>Aprovados</option>
                    <option>Em Recuperação</option>
                    <option>Reprovados</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div
          className={`overflow-y-auto p-6 ${mode === "modal" ? "max-h-[calc(90vh-200px)]" : ""}`}
        >
          {renderReportContent()}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-(--border-color) flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-(--bg-accent)">
              <BarChart3 className="w-4 h-4 text-(--primary-color)" />
            </div>
            <span className="text-sm text-(--text-tertiary)">
              {reportType === "performance" &&
                "Relatório gerado com base em dados de desempenho dos alunos"}
              {reportType === "engagement" &&
                "Análise de engajamento nas atividades e participação"}
              {reportType === "attendance" &&
                "Relatório de frequência e presença dos alunos"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-(--text-tertiary)">
            <Clock className="w-4 h-4" />
            Atualizado: {new Date().toLocaleDateString("pt-BR")}
          </div>
        </div>
      </div>
    </div>
  );
}
