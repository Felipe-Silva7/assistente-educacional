import { useEffect, useState } from "react";
import {
  BookOpen,
  Users,
  FileText,
  BarChart3,
  TrendingUp,
  Sparkles,
  Plus,
  Settings,
  BookMarked,
  PenTool,
  Target,
  Presentation,
  Folder,
  GraduationCap,
} from "lucide-react";

import LogoCleanRebg from "../../assets/images/logo-clean-removebg.png";
import ProfileMenu from "../../components/layout/ProfileMenu";
import CreateLessonAI from "./components/CreateLessonPlanAI";
import CreateSlidesAI from "./components/CreateSlidesAI";
import EvaluationActivityCreator from "./components/EvaluationActivityCreator";
import AIActivityCreator from "./components/AIActivityCreator";
import ReportsManager from "./components/ReportsManager";
import SubjectsManager from "./components/SubjectsManager";
import StudentPerformanceManager from "../reports/components/StudentPerformanceManager";
import ClassesManager from "../turmas/components/ClassesManager";
import ActivitiesManager from "../activities/components/ActivitiesManager";
import FilesManager from "./components/FilesManager";
import SchoolProfileSwitcher from "./components/SchoolProfileSwitcher";
import SchoolProfileManager from "./components/SchoolProfileManager";
import { useAuth } from "../../app/AuthContext";
import { useSchoolProfile } from "../../app/SchoolProfileContext";
import { useTheme } from "../../app/ThemeContext";
import {
  getActivities,
  getClasses,
  getEnrollments,
  getGrades,
  getStudents,
  type ActivityData,
  type ActivityGradeData,
  type ClassData,
} from "../../lib/api";

interface DashboardProps {
  onLogout?: () => void;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
  onClassesClick?: () => void;
  onActivitiesClick?: () => void;
}

export default function Dashboard({
  onLogout,
  onProfileClick,
  onSettingsClick,
  onClassesClick,
  onActivitiesClick,
}: DashboardProps) {
  const { user, token } = useAuth();
  const { theme } = useTheme();
  const { activeProfile } = useSchoolProfile();
  const [showProfileManager, setShowProfileManager] = useState(false);
  const [profileManagerInitialView, setProfileManagerInitialView] = useState<"list" | "form">("list");
  const [showCreateSlides, setShowCreateSlides] = useState(false);
  const [showCreateLesson, setShowCreateLesson] = useState(false);
  const [showEvaluationCreator, setShowEvaluationCreator] = useState(false);
  const [showAICreator, setShowAICreator] = useState(false);
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "files"
    | "classes"
    | "activities"
    | "reports"
    | "performance"
    | "subjects"
  >("overview");
  const [selectedClassFilter, setSelectedClassFilter] = useState<string | null>(
    null,
  );
  const [allClasses, setAllClasses] = useState<ClassData[]>([]);
  const [customSubjects, setCustomSubjects] = useState<string[]>([]);

  const handleClassClick = (className: string) => {
    setSelectedClassFilter(className);
    setActiveTab("activities");
  };

  const [overviewLoading, setOverviewLoading] = useState(false);
  const [overviewTotals, setOverviewTotals] = useState({
    students: 0,
    classes: 0,
    activities: 0,
    completionRatePct: 0,
  });

  const [recentClasses, setRecentClasses] = useState<
    Array<{
      id: string;
      name: string;
      subject: string;
      students: number;
      color: string;
    }>
  >([]);

  const [recentActivities, setRecentActivities] = useState<
    Array<{
      id: string;
      title: string;
      class: string;
      dueDate: string;
      status: string;
      submissions: number;
      total: number;
    }>
  >([]);

  const formatDueLabel = (iso?: string) => {
    if (!iso) return "Sem prazo";
    const due = new Date(iso);
    if (Number.isNaN(due.getTime())) return "Sem prazo";
    const now = new Date();
    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
    );
    const startOfDue = new Date(
      due.getFullYear(),
      due.getMonth(),
      due.getDate(),
    );
    const diffDays = Math.round(
      (startOfDue.getTime() - startOfToday.getTime()) / 86400000,
    );
    if (diffDays === 0) return "Hoje";
    if (diffDays === 1) return "Amanhã";
    if (diffDays < 0) return "Atrasado";
    return `${diffDays} dias`;
  };

  const refreshData = async () => {
    if (!token) return;
    try {
      const [classes, students, activities, enrollments] = await Promise.all([
        getClasses(token, activeProfile?.id),
        getStudents(token, activeProfile?.id),
        getActivities(token, activeProfile?.id),
        getEnrollments(token, activeProfile?.id),
      ]);

      let grades: ActivityGradeData[] = [];
      try {
        grades = await getGrades(token);
      } catch {
        grades = [];
      }

      const completed = activities.filter(
        (a) => a.status === "completed",
      ).length;
      const completionRatePct =
        activities.length > 0
          ? Math.round((completed / activities.length) * 100)
          : 0;

      const classIds = new Set(classes.map((c) => c.id));
      const scopedEnrollments = enrollments.filter((e) => classIds.has(e.class_id));

      const enrollmentCountByClassId = new Map<string, number>();
      for (const e of scopedEnrollments) {
        enrollmentCountByClassId.set(
          e.class_id,
          (enrollmentCountByClassId.get(e.class_id) ?? 0) + 1,
        );
      }

      const enrolledStudentIds = new Set(scopedEnrollments.map((e) => e.student_id));

      const topClasses = [...classes].slice(0, 4).map((c: ClassData) => ({
        id: c.id,
        name: c.name,
        subject: c.subject || "",
        students: enrollmentCountByClassId.get(c.id) ?? 0,
        color: c.color || "var(--primary-color)",
      }));

      const classNameById = new Map(classes.map((c) => [c.id, c.name]));

      const sortedActivities = [...activities].sort(
        (a: ActivityData, b: ActivityData) => {
          const aTime = a.due_date ? new Date(a.due_date).getTime() : 0;
          const bTime = b.due_date ? new Date(b.due_date).getTime() : 0;
          return bTime - aTime;
        },
      );

      const deliveredByActivityId = new Map<string, Set<string>>();
      for (const g of grades) {
        const delivered =
          g.status === "submitted" ||
          g.status === "graded" ||
          (g.score !== undefined && g.score !== null);
        if (!delivered) continue;
        if (!deliveredByActivityId.has(g.activity_id)) {
          deliveredByActivityId.set(g.activity_id, new Set());
        }
        deliveredByActivityId.get(g.activity_id)!.add(g.student_id);
      }

      const topActivities = sortedActivities.slice(0, 3).map((a) => {
        const total = enrollmentCountByClassId.get(a.class_id) ?? 0;
        const submissions = deliveredByActivityId.get(a.id)?.size ?? 0;
        return {
          id: a.id,
          title: a.title,
          class: classNameById.get(a.class_id) ?? "Turma Desconhecida",
          dueDate: formatDueLabel(a.due_date),
          status: a.status,
          submissions,
          total,
        };
      });

      setOverviewTotals({
        students: enrolledStudentIds.size,
        classes: classes.length,
        activities: activities.length,
        completionRatePct,
      });
      setAllClasses(classes);
      setRecentClasses(topClasses);
      setRecentActivities(topActivities);
    } catch (e) {
      console.error(e);
    }
  };

  const refreshOverview = async () => {
    if (!token) return;
    try {
      setOverviewLoading(true);
      await refreshData();
    } catch (e) {
      console.error(e);
    } finally {
      setOverviewLoading(false);
    }
  };

  useEffect(() => {
    refreshOverview();
  }, [token, activeProfile?.id]);

  useEffect(() => {
    if (activeTab !== "overview") return;
    refreshOverview();
  }, [activeTab]);

  useEffect(() => {
    const saved = localStorage.getItem("custom_subjects");
    if (saved) {
      try {
        setCustomSubjects(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, [activeTab]); // Refresh when switching tabs to stay in sync

  const subjects = Array.from(
    new Set([
      ...allClasses.map((c) => c.subject).filter(Boolean),
      ...customSubjects,
    ]),
  ).sort() as string[];

  const stats = [
    {
      label: "Total de Alunos",
      value: String(overviewTotals.students),
      icon: Users,
      color: "#1967d2",
      bgColor: "#e8f0fe",
    },
    {
      label: "Turmas Ativas",
      value: String(overviewTotals.classes),
      icon: BookOpen,
      color: "#188038",
      bgColor: "#e6f4ea",
    },
    {
      label: "Atividades Criadas",
      value: String(overviewTotals.activities),
      icon: FileText,
      color: "#f9ab00",
      bgColor: "#fef7e0",
    },
    {
      label: "Taxa de Conclusão",
      value: `${overviewTotals.completionRatePct}%`,
      icon: TrendingUp,
      color: "#d93025",
      bgColor: "#fce8e6",
    },
  ];

  const aiSuggestions = [
    {
      title: "Criar slides sobre frações",
      description: "Apresentação interativa para 9º Ano A",
      icon: Presentation,
    },
    {
      title: "Criar plano de aula",
      description: "Baseado no desempenho da turma",
      icon: BookMarked,
    },
    {
      title: "Gerar exercícios de revisão",
      description: "Para os tópicos com menor aproveitamento",
      icon: PenTool,
    },
    {
      title: "Análise de desempenho",
      description: "5 alunos precisam de atenção especial",
      icon: Target,
      action: () => setActiveTab("performance"),
    },
  ];

  const [initialSuggestionData, setInitialSuggestionData] = useState<any>(null);

  const handleSuggestionClick = (suggestion: any) => {
    const title = suggestion.title.toLowerCase();
    const description = suggestion.description;

    // Parser simples para extrair tópico
    // "Criar slides sobre frações" -> topic: "frações"
    let topic = "";
    if (title.includes("sobre ")) {
      topic = title.split("sobre ")[1];
    } else if (title.includes("de ")) {
      topic = title.split("de ")[1];
    }

    if (title.includes("slides")) {
      setInitialSuggestionData({
        title: suggestion.title, // Use title as presentation title
        topic: topic,
        subject: "", // Could try to infer from description but keep empty for now
      });
      setShowCreateSlides(true);
    } else if (title.includes("plano de aula")) {
      setInitialSuggestionData({
        title: `Aula sobre ${topic || "Novo Tópico"}`,
        topic: topic,
      });
      setShowCreateLesson(true);
    } else if (
      title.includes("exercícios") ||
      title.includes("atividade") ||
      title.includes("análise")
    ) {
      if (suggestion.action) {
        suggestion.action();
        return;
      }
      setInitialSuggestionData({
        title: suggestion.title,
        description: `Gere uma atividade baseada em: ${description}`,
      });
      setShowAICreator(true);
    }
  };

  return (
    <div className="min-h-screen bg-(--bg-secondary)">
      {/* Header */}
      <header className="bg-(--header-bg) shadow-sm border-b border-(--border-color) sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <img
                src={LogoCleanRebg}
                alt="Logo"
                className="h-8 sm:h-20 w-auto object-contain shrink-0"
              />

              <div className="min-w-0">
                <h1 className="text-[15px] sm:text-lg md:text-xl font-bold text-(--text-secondary) leading-none whitespace-nowrap overflow-hidden text-ellipsis tracking-tight">
                  SIGA - Sistema Inteligente de Geração de Aulas
                </h1>
                <p className="hidden md:block text-xs text-(--text-tertiary)">
                  Dashboard
                </p>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-1 sm:gap-4 shrink-0">
              <SchoolProfileSwitcher
                onOpenManagement={() => {
                  setProfileManagerInitialView("list");
                  setShowProfileManager(true);
                }}
                onOpenAddForm={() => {
                  setProfileManagerInitialView("form");
                  setShowProfileManager(true);
                }}
              />

              <button
                className="hidden md:block p-2 hover:bg-(--bg-accent) rounded-lg transition"
                onClick={onSettingsClick}
              >
                <Settings className="w-5 h-5 text-(--text-tertiary)" />
              </button>

              <div className="hidden md:block h-8 w-px bg-(--border-color)"></div>

              <ProfileMenu
                onLogout={onLogout}
                onProfileClick={onProfileClick}
                onSettingsClick={onSettingsClick}
                onSchoolProfileClick={() => {
                  setProfileManagerInitialView("list");
                  setShowProfileManager(true);
                }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2 text-(--text-primary)">
            Olá, {user?.name || "Professor"}!
          </h2>
          <p className="text-lg text-(--text-tertiary)">
            Aqui está um resumo das suas atividades.
          </p>
        </div>

        {/* Tabs Navigation */}
        <div className="mb-8 border-b border-(--border-color)">
          <div className="flex gap-6 overflow-x-auto">
            <button
              onClick={() => setActiveTab("overview")}
              className={`pb-4 px-2 font-medium transition whitespace-nowrap ${
                activeTab === "overview"
                  ? "border-b-2"
                  : "text-(--text-tertiary) hover:text-(--text-secondary)"
              }`}
              style={{
                borderColor:
                  activeTab === "overview"
                    ? "var(--primary-color)"
                    : "transparent",
                color:
                  activeTab === "overview"
                    ? "var(--primary-color)"
                    : "var(--text-tertiary)",
              }}
            >
              Visão Geral
            </button>
            <button
              onClick={() => setActiveTab("files")}
              className={`pb-4 px-2 font-medium transition whitespace-nowrap flex items-center gap-2 ${
                activeTab === "files"
                  ? "border-b-2"
                  : "text-(--text-tertiary) hover:text-(--text-secondary)"
              }`}
              style={{
                borderColor:
                  activeTab === "files"
                    ? "var(--primary-color)"
                    : "transparent",
                color:
                  activeTab === "files"
                    ? "var(--primary-color)"
                    : "var(--text-tertiary)",
              }}
            >
              <Folder className="w-4 h-4" />
              Meus Arquivos
            </button>
            <button
              onClick={() => setActiveTab("classes")}
              className={`pb-4 px-2 font-medium transition whitespace-nowrap flex items-center gap-2 ${
                activeTab === "classes"
                  ? "border-b-2"
                  : "text-(--text-tertiary) hover:text-(--text-secondary)"
              }`}
              style={{
                borderColor:
                  activeTab === "classes"
                    ? "var(--primary-color)"
                    : "transparent",
                color:
                  activeTab === "classes"
                    ? "var(--primary-color)"
                    : "var(--text-tertiary)",
              }}
            >
              <BookOpen className="w-4 h-4" />
              Gerenciar Turmas
            </button>
            <button
              onClick={() => setActiveTab("activities")}
              className={`pb-4 px-2 font-medium transition whitespace-nowrap flex items-center gap-2 ${
                activeTab === "activities"
                  ? "border-b-2"
                  : "text-(--text-tertiary) hover:text-(--text-secondary)"
              }`}
              style={{
                borderColor:
                  activeTab === "activities"
                    ? "var(--primary-color)"
                    : "transparent",
                color:
                  activeTab === "activities"
                    ? "var(--primary-color)"
                    : "var(--text-tertiary)",
              }}
            >
              <FileText className="w-4 h-4" />
              Gerenciar Atividades
            </button>
              <button
              onClick={() => setActiveTab("subjects")}
              className={`pb-4 px-2 font-medium transition whitespace-nowrap flex items-center gap-2 ${
                activeTab === "subjects"
                  ? "border-b-2"
                  : "text-(--text-tertiary) hover:text-(--text-secondary)"
              }`}
              style={{
                borderColor:
                  activeTab === "subjects"
                    ? "var(--primary-color)"
                    : "transparent",
                color:
                  activeTab === "subjects"
                    ? "var(--primary-color)"
                    : "var(--text-tertiary)",
              }}
            >
              <BookMarked className="w-4 h-4" />
              Gerenciar Matérias
            </button>
            <button
              onClick={() => setActiveTab("reports")}
              className={`pb-4 px-2 font-medium transition whitespace-nowrap flex items-center gap-2 ${
                activeTab === "reports"
                  ? "border-b-2"
                  : "hover:text-(--text-secondary)"
              }`}
              style={{
                borderColor:
                  activeTab === "reports"
                    ? "var(--primary-color)"
                    : "transparent",
                color:
                  activeTab === "reports"
                    ? "var(--primary-color)"
                    : "var(--text-tertiary)",
              }}
            >
              <BarChart3 className="w-4 h-4" />
              Ver Relatórios
            </button>
            <button
              onClick={() => setActiveTab("performance")}
              className={`pb-4 px-2 font-medium transition whitespace-nowrap flex items-center gap-2 ${
                activeTab === "performance"
                  ? "border-b-2"
                  : "text-(--text-tertiary) hover:text-(--text-secondary)"
              }`}
              style={{
                borderColor:
                  activeTab === "performance"
                    ? "var(--primary-color)"
                    : "transparent",
                color:
                  activeTab === "performance"
                    ? "var(--primary-color)"
                    : "var(--text-tertiary)",
              }}
            >
              <TrendingUp className="w-4 h-4" />
              Desempenho
            </button>
          </div>
        </div>

        {/* Overview Tab Content */}
        {activeTab === "overview" && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-(--card-bg) rounded-xl p-6 shadow-sm border border-(--border-color) hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-(--bg-accent)">
                      <stat.icon className="w-6 h-6 text-(--primary-color)" />
                    </div>
                  </div>
                  <p className="text-sm mb-1 text-(--text-tertiary)">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold text-(--text-primary)">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-8">
              {/* AI Suggestions */}
              <div className="lg:col-span-1">
                <div className="bg-(--card-bg) rounded-xl p-6 shadow-sm border border-(--border-color)">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles
                      className="w-5 h-5"
                      style={{ color: "var(--primary-color)" }}
                    />
                    <h3 className="text-lg font-semibold text-(--text-primary)">
                      Sugestões IA
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {aiSuggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="p-4 rounded-lg hover:shadow-sm transition cursor-pointer bg-(--bg-secondary) hover:bg-(--bg-accent)"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-(--bg-accent)">
                            <suggestion.icon className="w-5 h-5 text-(--primary-color)" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm mb-1 text-(--text-primary)">
                              {suggestion.title}
                            </h4>
                            <p className="text-xs text-(--text-tertiary)">
                              {suggestion.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Activities */}
              <div className="lg:col-span-2">
                <div className="bg-(--card-bg) rounded-xl p-6 shadow-sm border border-(--border-color)">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-(--text-primary)">
                      Atividades Recentes
                    </h3>
                    <button
                      onClick={() => setShowEvaluationCreator(true)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition hover:shadow-md bg-(--primary-color)"
                    >
                      <Plus className="w-4 h-4" />
                      Nova Atividade
                    </button>
                  </div>
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg border border-(--border-color) hover:shadow-sm transition"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4
                              className="font-semibold mb-1"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {activity.title}
                            </h4>
                            <p className="text-sm text-(--text-tertiary)">
                              {activity.class}
                            </p>
                          </div>
                          <span
                            className="px-3 py-1 rounded-full text-xs font-medium"
                            style={{
                              backgroundColor:
                                activity.status === "pending"
                                  ? "#fef7e0"
                                  : "#e6f4ea",
                              color:
                                activity.status === "pending"
                                  ? "#f9ab00"
                                  : "#188038",
                            }}
                          >
                            Entrega: {activity.dueDate}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${
                                  (activity.submissions / activity.total) * 100
                                }%`,
                                backgroundColor: "var(--primary-color)",
                              }}
                            ></div>
                          </div>
                          <span
                            className="text-sm font-medium whitespace-nowrap"
                            style={{ color: "var(--text-tertiary)" }}
                          >
                            {activity.submissions}/{activity.total}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Classes Grid */}
            <div className="bg-(--card-bg) rounded-xl p-6 shadow-sm border border-(--border-color)">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-(--text-primary)">
                  Minhas Turmas
                </h3>
                <button
                  onClick={() => setActiveTab("classes")}
                  className="text-sm font-medium hover:opacity-75 transition"
                  style={{ color: "var(--primary-color)" }}
                >
                  Ver todas
                </button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {recentClasses.map((classItem, index) => (
                  <div
                    key={index}
                    onClick={() => handleClassClick(classItem.name)}
                    className="p-5 rounded-xl cursor-pointer hover:shadow-md transition border-2"
                    style={{
                      borderColor: classItem.color,
                      backgroundColor:
                        "color-mix(in srgb, var(--card-bg), transparent 90%)",
                    }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: classItem.color }}
                      >
                        <BookOpen className="w-5 h-5 text-white" />
                      </div>
                      <span
                        className="text-xs font-medium px-2 py-1 rounded-full bg-(--card-bg)"
                        style={{ color: classItem.color }}
                      >
                        {classItem.students} alunos
                      </span>
                    </div>
                    <h4 className="font-bold text-lg mb-1 text-(--text-primary)">
                      {classItem.name}
                    </h4>
                    <p className="text-sm text-(--text-tertiary)">
                      {classItem.subject}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-5 gap-4">
              <button
                onClick={() => setShowCreateSlides(true)}
                className="p-6 bg-(--card-bg) rounded-xl border-2 border-dashed hover:shadow-md transition text-left h-full"
                style={{ borderColor: "var(--border-color)" }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-3"
                  style={{ backgroundColor: "rgba(147, 52, 230, 0.1)" }}
                >
                  <Presentation
                    className="w-6 h-6"
                    style={{ color: "var(--purple-color)" }}
                  />
                </div>
                <h4
                  className="font-semibold mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  Criar Slides com IA
                </h4>
                <p
                  className="text-sm"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  Apresentações profissionais em minutos
                </p>
              </button>

              <button
                onClick={() => setShowCreateLesson(true)}
                className="p-6 bg-(--card-bg) rounded-xl border-2 border-dashed border-(--border-color) hover:shadow-md transition text-left h-full"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-3"
                  style={{ backgroundColor: "rgba(25, 103, 210, 0.1)" }}
                >
                  <Plus
                    className="w-6 h-6"
                    style={{ color: "var(--primary-color)" }}
                  />
                </div>
                <h4 className="font-semibold mb-1 text-(--text-primary)">
                  Criar Plano de Aula
                </h4>
                <p className="text-sm text-(--text-tertiary)">
                  Use IA para gerar planos personalizados
                </p>
              </button>

              <button
                onClick={() => setShowEvaluationCreator(true)}
                className="p-6 bg-(--card-bg) rounded-xl border-2 border-dashed border-(--border-color) hover:shadow-md transition text-left h-full"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-3"
                  style={{ backgroundColor: "rgba(79, 70, 229, 0.1)" }}
                >
                  <GraduationCap
                    className="w-6 h-6"
                    style={{ color: "#4f46e5" }}
                  />
                </div>
                <h4 className="font-semibold mb-1 text-(--text-primary)">
                  Criar Atividades Avaliativas
                </h4>
                <p className="text-sm text-(--text-tertiary)">
                  Gerar provas e avaliações completas
                </p>
              </button>

              <button
                onClick={() => setShowAICreator(true)}
                className="p-6 bg-(--card-bg) rounded-xl border-2 border-dashed border-(--border-color) hover:shadow-md transition text-left h-full"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-3"
                  style={{ backgroundColor: "rgba(234, 88, 12, 0.1)" }}
                >
                  <Sparkles className="w-6 h-6" style={{ color: "#ea580c" }} />
                </div>
                <h4 className="font-semibold mb-1 text-(--text-primary)">
                  Criar Atividades com IA
                </h4>
                <p className="text-sm text-(--text-tertiary)">
                  Exercícios e tarefas personalizadas
                </p>
              </button>

              <button
                onClick={() => setActiveTab("performance")}
                className="p-6 bg-(--card-bg) rounded-xl border-2 border-dashed border-(--border-color) hover:shadow-md transition text-left h-full"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-3"
                  style={{ backgroundColor: "rgba(16, 185, 129, 0.1)" }}
                >
                  <Users className="w-6 h-6" style={{ color: "#10b981" }} />
                </div>
                <h4 className="font-semibold mb-1 text-(--text-primary)">
                  Situação dos Alunos
                </h4>
                <p className="text-sm text-(--text-tertiary)">
                  Análise detalhada de desempenho
                </p>
              </button>
            </div>
          </>
        )}

        {/* Classes Tab Content */}
        {activeTab === "classes" && (
          <ClassesManager
            onClassClick={handleClassClick}
            onRefresh={refreshOverview}
          />
        )}

        {/* Activities Tab Content */}
        {activeTab === "activities" && (
          <ActivitiesManager initialFilter={selectedClassFilter} />
        )}

        {/* Reports Tab Content */}
        {activeTab === "reports" && <ReportsManager mode="tab" />}

        {/* Performance Tab Content */}
        {activeTab === "performance" && <StudentPerformanceManager />}

        {/* Files Tab Content */}
        {activeTab === "files" && <FilesManager />}

        {/* Subjects Tab Content */}
        {activeTab === "subjects" && (
          <SubjectsManager classes={allClasses} onRefresh={refreshOverview} />
        )}
      </main>

      {showEvaluationCreator && (
        <EvaluationActivityCreator
          classes={allClasses.map((c) => c.name)}
          subjects={subjects}
          onClose={() => setShowEvaluationCreator(false)}
          onSave={(activity: any) => {
            console.log("Nova atividade avaliativa criada:", activity);
            setShowEvaluationCreator(false);
          }}
        />
      )}

      {showAICreator && (
        <AIActivityCreator
          classes={allClasses.map((c) => c.name)}
          subjects={subjects}
          initialData={initialSuggestionData}
          onClose={() => {
            setShowAICreator(false);
            setInitialSuggestionData(null);
          }}
          onSave={(activity: any) => {
            console.log("Atividade com IA criada:", activity);
            setShowAICreator(false);
            setInitialSuggestionData(null);
          }}
        />
      )}

      {showCreateSlides && (
        <CreateSlidesAI
          classes={allClasses.map((c) => c.name)}
          subjects={subjects}
          initialData={initialSuggestionData}
          onClose={() => {
            setShowCreateSlides(false);
            setInitialSuggestionData(null);
          }}
          onSave={(slides) => {
            console.log("Slides salvos:", slides);
            setShowCreateSlides(false);
            setInitialSuggestionData(null);
          }}
        />
      )}

      {showCreateLesson && (
        <CreateLessonAI
          classes={allClasses.map((c) => c.name)}
          subjects={subjects}
          initialData={initialSuggestionData}
          onClose={() => {
            setShowCreateLesson(false);
            setInitialSuggestionData(null);
          }}
          onSave={(lesson) => {
            console.log("Aula salva:", lesson);
            // Aqui você pode implementar a lógica para salvar a aula
            setShowCreateLesson(false);
            setInitialSuggestionData(null);
          }}
        />
      )}
      <SchoolProfileManager
        isOpen={showProfileManager}
        onClose={() => setShowProfileManager(false)}
        initialView={profileManagerInitialView}
      />
    </div>
  );
}
