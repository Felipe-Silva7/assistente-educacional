import { useState } from "react";
import {
  Brain,
  BookOpen,
  Users,
  FileText,
  BarChart3,
  TrendingUp,
  Sparkles,
  Plus,
  Search,
  Bell,
  Settings,
  BookMarked,
  PenTool,
  Target,
  Presentation,
  Folder,
  Download,
  Trash2,
  Edit,
  FileImage,
  FileVideo,
} from "lucide-react";
import ProfileMenu from "../../components/layout/ProfileMenu";
import CreateLessonAI from "./components/CreateLessonAI";
import CreateSlidesAI from "./components/CreateSlidesAI";
import CorrectActivitiesAI from "./components/CorrectActivitiesAI";
import ViewReportsAI from "./components/ViewReportsAI";
import CreateActivity from "./components/CreateActivity";
import ClassesManager from "../turmas/components/ClassesManager";
import ActivitiesManager from "../activities/components/ActivitiesManager";
import UploadFileModal from "./components/files/UploadFileModal";
import { useAuth } from "../../app/AuthContext";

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
  const { user } = useAuth();
  const [showViewReports, setShowViewReports] = useState(false);
  const [showCorrectActivities, setShowCorrectActivities] = useState(false);
  const [showCreateSlides, setShowCreateSlides] = useState(false);
  const [showCreateLesson, setShowCreateLesson] = useState(false);
  const [showCreateActivity, setShowCreateActivity] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "overview" | "files" | "classes" | "activities"
  >("overview");
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Dados mockados
  const [files, setFiles] = useState([
    {
      id: "1",
      name: "Prova de Matemática - 9º Ano.pdf",
      type: "pdf",
      size: "2.4 MB",
      date: "15/01/2025",
      class: "9º Ano A",
      icon: BarChart3,
      color: "#d93025",
    },
    {
      id: "2",
      name: "Exercícios de Geometria.docx",
      type: "document",
      size: "1.2 MB",
      date: "14/01/2025",
      class: "9º Ano B",
      icon: FileText,
      color: "#1967d2",
    },
    {
      id: "3",
      name: "Apresentação Frações.pptx",
      type: "presentation",
      size: "5.8 MB",
      date: "13/01/2025",
      class: "8º Ano A",
      icon: Presentation,
      color: "#f9ab00",
    },
    {
      id: "4",
      name: "Video Aula - Equações.mp4",
      type: "video",
      size: "45.2 MB",
      date: "12/01/2025",
      class: "9º Ano A",
      icon: FileVideo,
      color: "#9334e6",
    },
    {
      id: "5",
      name: "Diagrama Teorema de Pitágoras.png",
      type: "image",
      size: "856 KB",
      date: "11/01/2025",
      class: "8º Ano B",
      icon: FileImage,
      color: "#188038",
    },
    {
      id: "6",
      name: "Lista de Exercícios - Álgebra.pdf",
      type: "pdf",
      size: "1.8 MB",
      date: "10/01/2025",
      class: "9º Ano A",
      icon: BarChart3,
      color: "#d93025",
    },
  ]);

  // Dados mockados
  const stats = [
    {
      label: "Total de Alunos",
      value: "248",
      icon: Users,
      color: "#1967d2",
      bgColor: "#e8f0fe",
    },
    {
      label: "Turmas Ativas",
      value: "8",
      icon: BookOpen,
      color: "#188038",
      bgColor: "#e6f4ea",
    },
    {
      label: "Atividades Criadas",
      value: "124",
      icon: FileText,
      color: "#f9ab00",
      bgColor: "#fef7e0",
    },
    {
      label: "Taxa de Conclusão",
      value: "87%",
      icon: TrendingUp,
      color: "#d93025",
      bgColor: "#fce8e6",
    },
  ];

  const recentClasses = [
    { name: "9º Ano A", subject: "Matemática", students: 32, color: "#1967d2" },
    { name: "8º Ano B", subject: "Português", students: 28, color: "#188038" },
    { name: "7º Ano C", subject: "Ciências", students: 30, color: "#f9ab00" },
    { name: "9º Ano B", subject: "História", students: 29, color: "#d93025" },
  ];

  const recentActivities = [
    {
      title: "Prova de Geometria",
      class: "9º Ano A",
      dueDate: "Hoje",
      status: "pending",
      submissions: 12,
      total: 32,
    },
    {
      title: "Redação sobre Literatura",
      class: "8º Ano B",
      dueDate: "Amanhã",
      status: "active",
      submissions: 28,
      total: 28,
    },
    {
      title: "Exercícios de Química",
      class: "7º Ano C",
      dueDate: "3 dias",
      status: "active",
      submissions: 15,
      total: 30,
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
    },
  ];

  // Funções de manipulação de arquivos
  // Removed duplicate files declaration

  // Funções de manipulação de arquivos
  const handleUploadFile = (fileData: any) => {
    const newFile = {
      id: Date.now().toString(),
      ...fileData,
      icon: getIconForType(fileData.type),
    };
    setFiles([newFile, ...files]);
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case "pdf":
        return BarChart3;
      case "document":
        return FileText;
      case "presentation":
        return Presentation;
      case "video":
        return FileVideo;
      case "image":
        return FileImage;
      default:
        return FileText;
    }
  };

  const handleFileSelect = (fileId: string) => {
    if (selectedFiles.includes(fileId)) {
      setSelectedFiles(selectedFiles.filter((id) => id !== fileId));
    } else {
      setSelectedFiles([...selectedFiles, fileId]);
    }
  };

  const handleDeleteFiles = () => {
    if (selectedFiles.length === 0) return;
    const confirm = window.confirm(
      `Deseja deletar ${selectedFiles.length} arquivo(s)?`
    );
    if (confirm) {
      console.log("Deletando arquivos:", selectedFiles);
      setSelectedFiles([]);
    }
  };

  const handleDownloadFile = (fileName: string) => {
    console.log("Baixando arquivo:", fileName);
    alert(`Download iniciado: ${fileName}`);
  };

  const handleEditFile = (fileName: string) => {
    console.log("Editando arquivo:", fileName);
    alert(`Editar: ${fileName}`);
  };

  const handleDeleteFile = (fileName: string) => {
    const confirm = window.confirm(`Deseja deletar "${fileName}"?`);
    if (confirm) {
      console.log("Deletando arquivo:", fileName);
    }
  };

  const handleSelectAllFiles = () => {
    if (selectedFiles.length === files.length) {
      setSelectedFiles([]);
    } else {
      setSelectedFiles(files.map((file) => file.id));
    }
  };

  // Filtrar arquivos baseado na busca
  const filteredFiles = files.filter(
    (file) =>
      file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.class.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f9fa" }}>
      {/* Header */}
      <header
        className="bg-white shadow-sm border-b sticky top-0 z-50"
        style={{ borderColor: "#e0e0e0" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: "#1967d2" }}
              >
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1
                  className="text-lg font-semibold"
                  style={{ color: "#202124" }}
                >
                  EduAI Professor
                </h1>
                <p className="text-xs" style={{ color: "#5f6368" }}>
                  Dashboard
                </p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                  style={{ color: "#5f6368" }}
                />
                <input
                  type="text"
                  placeholder="Buscar turmas, alunos ou atividades..."
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition"
                  style={{ borderColor: "#dadce0", color: "#202124" }}
                />
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition relative">
                <Bell className="w-5 h-5" style={{ color: "#5f6368" }} />
                <span
                  className="absolute top-1 right-1 w-2 h-2 rounded-full"
                  style={{ backgroundColor: "#d93025" }}
                ></span>
              </button>

              <button
                className="p-2 hover:bg-gray-100 rounded-lg transition"
                onClick={onSettingsClick}
              >
                <Settings className="w-5 h-5" style={{ color: "#5f6368" }} />
              </button>

              <div
                className="h-8 w-px"
                style={{ backgroundColor: "#e0e0e0" }}
              ></div>

              <ProfileMenu
                onLogout={onLogout}
                onProfileClick={onProfileClick}
                onSettingsClick={onSettingsClick}
                onClassesClick={() => setActiveTab("classes")}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2" style={{ color: "#202124" }}>
            Olá, {user?.name || "Professor"}! 👋
          </h2>
          <p className="text-lg" style={{ color: "#5f6368" }}>
            Aqui está um resumo das suas atividades hoje
          </p>
        </div>

        {/* Tabs Navigation */}
        <div className="mb-8 border-b" style={{ borderColor: "#e0e0e0" }}>
          <div className="flex gap-6 overflow-x-auto">
            <button
              onClick={() => setActiveTab("overview")}
              className={`pb-4 px-2 font-medium transition whitespace-nowrap ${
                activeTab === "overview"
                  ? "border-b-2"
                  : "text-gray-600 hover:text-gray-900"
              }`}
              style={{
                borderColor:
                  activeTab === "overview" ? "#1967d2" : "transparent",
                color: activeTab === "overview" ? "#1967d2" : "#5f6368",
              }}
            >
              Visão Geral
            </button>
            <button
              onClick={() => setActiveTab("files")}
              className={`pb-4 px-2 font-medium transition whitespace-nowrap flex items-center gap-2 ${
                activeTab === "files" ? "border-b-2" : "hover:text-gray-900"
              }`}
              style={{
                borderColor: activeTab === "files" ? "#1967d2" : "transparent",
                color: activeTab === "files" ? "#1967d2" : "#5f6368",
              }}
            >
              <Folder className="w-4 h-4" />
              Meus Arquivos
            </button>
            <button
              onClick={() => setActiveTab("classes")}
              className={`pb-4 px-2 font-medium transition whitespace-nowrap flex items-center gap-2 ${
                activeTab === "classes" ? "border-b-2" : "hover:text-gray-900"
              }`}
              style={{
                borderColor:
                  activeTab === "classes" ? "#1967d2" : "transparent",
                color: activeTab === "classes" ? "#1967d2" : "#5f6368",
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
                  : "hover:text-gray-900"
              }`}
              style={{
                borderColor:
                  activeTab === "activities" ? "#1967d2" : "transparent",
                color: activeTab === "activities" ? "#1967d2" : "#5f6368",
              }}
            >
              <FileText className="w-4 h-4" />
              Gerenciar Atividades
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
                  className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition"
                  style={{ borderColor: "#e0e0e0" }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: stat.bgColor }}
                    >
                      <stat.icon
                        className="w-6 h-6"
                        style={{ color: stat.color }}
                      />
                    </div>
                  </div>
                  <p className="text-sm mb-1" style={{ color: "#5f6368" }}>
                    {stat.label}
                  </p>
                  <p
                    className="text-3xl font-bold"
                    style={{ color: "#202124" }}
                  >
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-8">
              {/* AI Suggestions */}
              <div className="lg:col-span-1">
                <div
                  className="bg-white rounded-xl p-6 shadow-sm border"
                  style={{ borderColor: "#e0e0e0" }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles
                      className="w-5 h-5"
                      style={{ color: "#1967d2" }}
                    />
                    <h3
                      className="text-lg font-semibold"
                      style={{ color: "#202124" }}
                    >
                      Sugestões IA
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {aiSuggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg hover:shadow-sm transition cursor-pointer"
                        style={{ backgroundColor: "#f8f9fa" }}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                            style={{ backgroundColor: "#e8f0fe" }}
                          >
                            <suggestion.icon
                              className="w-5 h-5"
                              style={{ color: "#1967d2" }}
                            />
                          </div>
                          <div className="flex-1">
                            <h4
                              className="font-semibold text-sm mb-1"
                              style={{ color: "#202124" }}
                            >
                              {suggestion.title}
                            </h4>
                            <p className="text-xs" style={{ color: "#5f6368" }}>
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
                <div
                  className="bg-white rounded-xl p-6 shadow-sm border"
                  style={{ borderColor: "#e0e0e0" }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3
                      className="text-lg font-semibold"
                      style={{ color: "#202124" }}
                    >
                      Atividades Recentes
                    </h3>
                    <button
                      onClick={() => setShowCreateActivity(true)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition hover:shadow-md"
                      style={{ backgroundColor: "#1967d2" }}
                    >
                      <Plus className="w-4 h-4" />
                      Nova Atividade
                    </button>
                  </div>
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg border hover:shadow-sm transition"
                        style={{ borderColor: "#e0e0e0" }}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4
                              className="font-semibold mb-1"
                              style={{ color: "#202124" }}
                            >
                              {activity.title}
                            </h4>
                            <p className="text-sm" style={{ color: "#5f6368" }}>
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
                                backgroundColor: "#1967d2",
                              }}
                            ></div>
                          </div>
                          <span
                            className="text-sm font-medium whitespace-nowrap"
                            style={{ color: "#5f6368" }}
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
            <div
              className="bg-white rounded-xl p-6 shadow-sm border"
              style={{ borderColor: "#e0e0e0" }}
            >
              <div className="flex items-center justify-between mb-6">
                <h3
                  className="text-lg font-semibold"
                  style={{ color: "#202124" }}
                >
                  Minhas Turmas
                </h3>
                <button
                  onClick={() => setActiveTab("classes")}
                  className="text-sm font-medium hover:opacity-75 transition"
                  style={{ color: "#1967d2" }}
                >
                  Ver todas
                </button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {recentClasses.map((classItem, index) => (
                  <div
                    key={index}
                    className="p-5 rounded-xl cursor-pointer hover:shadow-md transition border-2"
                    style={{
                      borderColor: classItem.color,
                      backgroundColor: `${classItem.color}10`,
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
                        className="text-xs font-medium px-2 py-1 rounded-full bg-white"
                        style={{ color: classItem.color }}
                      >
                        {classItem.students} alunos
                      </span>
                    </div>
                    <h4
                      className="font-bold text-lg mb-1"
                      style={{ color: "#202124" }}
                    >
                      {classItem.name}
                    </h4>
                    <p className="text-sm" style={{ color: "#5f6368" }}>
                      {classItem.subject}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 grid md:grid-cols-4 gap-4">
              <button
                onClick={() => setShowCreateSlides(true)}
                className="p-6 bg-white rounded-xl border-2 border-dashed hover:shadow-md transition text-left"
                style={{ borderColor: "#dadce0" }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-3"
                  style={{ backgroundColor: "#f3e8ff" }}
                >
                  <Presentation
                    className="w-6 h-6"
                    style={{ color: "#9334e6" }}
                  />
                </div>
                <h4 className="font-semibold mb-1" style={{ color: "#202124" }}>
                  Criar Slides com IA
                </h4>
                <p className="text-sm" style={{ color: "#5f6368" }}>
                  Apresentações profissionais em minutos
                </p>
              </button>
              <button
                onClick={() => setShowCreateLesson(true)}
                className="p-6 bg-white rounded-xl border-2 border-dashed hover:shadow-md transition text-left"
                style={{ borderColor: "#dadce0" }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-3"
                  style={{ backgroundColor: "#e8f0fe" }}
                >
                  <Plus className="w-6 h-6" style={{ color: "#1967d2" }} />
                </div>
                <h4 className="font-semibold mb-1" style={{ color: "#202124" }}>
                  Criar Plano de Aula
                </h4>
                <p className="text-sm" style={{ color: "#5f6368" }}>
                  Use IA para gerar planos personalizados
                </p>
              </button>

              <button
                onClick={() => setShowCorrectActivities(true)}
                className="p-6 bg-white rounded-xl border-2 border-dashed hover:shadow-md transition text-left"
                style={{ borderColor: "#dadce0" }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-3"
                  style={{ backgroundColor: "#e6f4ea" }}
                >
                  <FileText className="w-6 h-6" style={{ color: "#188038" }} />
                </div>
                <h4 className="font-semibold mb-1" style={{ color: "#202124" }}>
                  Corrigir Atividades
                </h4>
                <p className="text-sm" style={{ color: "#5f6368" }}>
                  Correção automática com feedback
                </p>
              </button>

              <button
                onClick={() => setShowViewReports(true)}
                className="p-6 bg-white rounded-xl border-2 border-dashed hover:shadow-md transition text-left"
                style={{ borderColor: "#dadce0" }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-3"
                  style={{ backgroundColor: "#fef7e0" }}
                >
                  <BarChart3 className="w-6 h-6" style={{ color: "#f9ab00" }} />
                </div>
                <h4 className="font-semibold mb-1" style={{ color: "#202124" }}>
                  Ver Relatórios
                </h4>
                <p className="text-sm" style={{ color: "#5f6368" }}>
                  Análise detalhada de desempenho
                </p>
              </button>
            </div>
          </>
        )}

        {/* Classes Tab Content */}
        {activeTab === "classes" && <ClassesManager />}

        {/* Activities Tab Content */}
        {activeTab === "activities" && <ActivitiesManager />}

        {/* Files Tab Content */}
        {activeTab === "files" && (
          <div
            className="bg-white rounded-xl shadow-sm border"
            style={{ borderColor: "#e0e0e0" }}
          >
            {/* Files Header */}
            <div className="p-6 border-b" style={{ borderColor: "#e0e0e0" }}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3
                    className="text-lg font-semibold"
                    style={{ color: "#202124" }}
                  >
                    Meus Arquivos
                  </h3>
                  <p className="text-sm" style={{ color: "#5f6368" }}>
                    Gerencie todos os seus arquivos em um só lugar
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {selectedFiles.length > 0 && (
                    <button
                      onClick={handleDeleteFiles}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition hover:shadow-md"
                      style={{ backgroundColor: "#fce8e6", color: "#d93025" }}
                    >
                      <Trash2 className="w-4 h-4" />
                      Deletar ({selectedFiles.length})
                    </button>
                  )}
                  <button
                    onClick={() => setShowUploadModal(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition hover:shadow-md"
                    style={{ backgroundColor: "#1967d2" }}
                  >
                    <Plus className="w-4 h-4" />
                    Novo Arquivo
                  </button>
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                  style={{ color: "#5f6368" }}
                />
                <input
                  type="text"
                  placeholder="Buscar arquivos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition"
                  style={{ borderColor: "#dadce0", color: "#202124" }}
                />
              </div>
            </div>

            {/* Files List */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr
                    className="text-left text-sm"
                    style={{ backgroundColor: "#f8f9fa", color: "#5f6368" }}
                  >
                    <th className="py-3 px-6 font-medium">
                      <input
                        type="checkbox"
                        checked={
                          selectedFiles.length === filteredFiles.length &&
                          filteredFiles.length > 0
                        }
                        onChange={handleSelectAllFiles}
                        className="w-4 h-4 rounded"
                      />
                    </th>
                    <th className="py-3 px-6 font-medium">Nome</th>
                    <th className="py-3 px-6 font-medium">Turma</th>
                    <th className="py-3 px-6 font-medium">Tamanho</th>
                    <th className="py-3 px-6 font-medium">Data</th>
                    <th className="py-3 px-6 font-medium text-right">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFiles.map((file) => (
                    <tr
                      key={file.id}
                      className="border-b hover:bg-gray-50 transition"
                      style={{ borderColor: "#f0f0f0" }}
                    >
                      <td className="py-3 px-6">
                        <input
                          type="checkbox"
                          checked={selectedFiles.includes(file.id)}
                          onChange={() => handleFileSelect(file.id)}
                          className="w-4 h-4 rounded"
                        />
                      </td>
                      <td className="py-3 px-6">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${file.color}20` }}
                          >
                            <file.icon
                              className="w-5 h-5"
                              style={{ color: file.color }}
                            />
                          </div>
                          <div>
                            <p
                              className="font-medium"
                              style={{ color: "#202124" }}
                            >
                              {file.name}
                            </p>
                            <p className="text-xs" style={{ color: "#5f6368" }}>
                              Arquivo .{file.type}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-6">
                        <span
                          className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100"
                          style={{ color: "#5f6368" }}
                        >
                          {file.class}
                        </span>
                      </td>
                      <td className="py-3 px-6" style={{ color: "#5f6368" }}>
                        {file.size}
                      </td>
                      <td className="py-3 px-6" style={{ color: "#5f6368" }}>
                        {file.date}
                      </td>
                      <td className="py-3 px-6">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleDownloadFile(file.name)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition"
                            title="Download"
                          >
                            <Download
                              className="w-4 h-4"
                              style={{ color: "#5f6368" }}
                            />
                          </button>
                          <button
                            onClick={() => handleEditFile(file.name)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition"
                            title="Editar"
                          >
                            <Edit
                              className="w-4 h-4"
                              style={{ color: "#5f6368" }}
                            />
                          </button>
                          <button
                            onClick={() => handleDeleteFile(file.name)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition"
                            title="Deletar"
                          >
                            <Trash2
                              className="w-4 h-4"
                              style={{ color: "#5f6368" }}
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Empty State */}
              {filteredFiles.length === 0 && (
                <div className="text-center py-12">
                  <Folder
                    className="w-16 h-16 mx-auto mb-4"
                    style={{ color: "#dadce0" }}
                  />
                  <h4
                    className="text-lg font-medium mb-2"
                    style={{ color: "#202124" }}
                  >
                    {searchTerm
                      ? "Nenhum arquivo encontrado"
                      : "Nenhum arquivo encontrado"}
                  </h4>
                  <p className="text-sm mb-6" style={{ color: "#5f6368" }}>
                    {searchTerm
                      ? "Tente uma busca diferente"
                      : "Comece adicionando seu primeiro arquivo"}
                  </p>
                  <button
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white mx-auto"
                    style={{ backgroundColor: "#1967d2" }}
                  >
                    <Plus className="w-4 h-4" />
                    Adicionar Arquivo
                  </button>
                </div>
              )}
            </div>

            {/* Files Summary */}
            <div
              className="p-4 border-t flex items-center justify-between text-sm"
              style={{ borderColor: "#e0e0e0", color: "#5f6368" }}
            >
              <div>
                {selectedFiles.length > 0 ? (
                  <span>
                    {selectedFiles.length} de {files.length} arquivos
                    selecionados
                  </span>
                ) : (
                  <span>{files.length} arquivos encontrados</span>
                )}
              </div>
              <div className="flex items-center gap-4">
                <button
                  className="flex items-center gap-1 hover:text-gray-900 transition"
                  onClick={() => window.print()}
                >
                  <FileText className="w-4 h-4" />
                  Exportar Lista
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {showViewReports && (
        <ViewReportsAI onClose={() => setShowViewReports(false)} />
      )}

      {showCreateActivity && (
        <CreateActivity
          onClose={() => setShowCreateActivity(false)}
          onSave={(activity) => {
            console.log("Nova atividade criada:", activity);
            setShowCreateActivity(false);
          }}
        />
      )}

      {showCorrectActivities && (
        <CorrectActivitiesAI
          onClose={() => setShowCorrectActivities(false)}
          onSave={(correction) => {
            console.log("Correção salva:", correction);
            setShowCorrectActivities(false);
          }}
        />
      )}

      {showCreateSlides && (
        <CreateSlidesAI
          onClose={() => setShowCreateSlides(false)}
          onSave={(slides) => {
            console.log("Slides salvos:", slides);
            setShowCreateSlides(false);
          }}
        />
      )}

      {showCreateLesson && (
        <CreateLessonAI
          onClose={() => setShowCreateLesson(false)}
          onSave={(lesson) => {
            console.log("Aula salva:", lesson);
            // Aqui você pode implementar a lógica para salvar a aula
            setShowCreateLesson(false);
          }}
        />
      )}
      <UploadFileModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUpload={handleUploadFile}
      />
    </div>
  );
}
