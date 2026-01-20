import React, { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Users,
  Award,
  Download,
  Calendar,
  Target,
  BookOpen,
  Eye,
  X,
  Filter as FilterIcon,
  RefreshCw,
  Printer,
  Share2,
  AlertCircle,
  CheckCircle,
  Clock,
} from "lucide-react";

interface ReportsManagerProps {
  onClose?: () => void;
  onExport?: (report: any) => void;
  mode?: "modal" | "tab";
}

type TimeRange = "day" | "week" | "month" | "quarter" | "year";
type ReportType = "performance" | "engagement" | "attendance" | "completion";

// Interfaces específicas para cada tipo de relatório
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

// Type Guard para verificar se os dados são de desempenho
function isPerformanceData(data: any): data is PerformanceData {
  return data && data.overall && "averageScore" in data.overall;
}

// Type Guard para verificar se os dados são de engajamento
function isEngagementData(data: any): data is EngagementData {
  return data && data.overall && "participation" in data.overall;
}

// Type Guard para verificar se os dados são de presença
function isAttendanceData(data: any): data is AttendanceData {
  return data && data.overall && "attendanceRate" in data.overall;
}

export default function ReportsManager({
  onClose,
  onExport,
  mode = "modal",
}: ReportsManagerProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>("month");
  const [reportType, setReportType] = useState<ReportType>("performance");
  const [selectedClass, setSelectedClass] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  // Dados mockados para demonstração
  const classes = [
    { id: "all", name: "Todas as Turmas" },
    { id: "9a", name: "9º Ano A - Matemática" },
    { id: "8b", name: "8º Ano B - Português" },
    { id: "7c", name: "7º Ano C - Ciências" },
    { id: "9b", name: "9º Ano B - História" },
  ];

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
      color: "text-blue-600",
    },
    {
      value: "engagement",
      label: "Engajamento",
      icon: Users,
      color: "text-green-600",
    },
    {
      value: "attendance",
      label: "Presença",
      icon: Calendar,
      color: "text-purple-600",
    },
    {
      value: "completion",
      label: "Conclusão",
      icon: CheckCircle,
      color: "text-orange-600",
    },
  ];

  // Dados de desempenho
  const performanceData: PerformanceData = {
    overall: {
      averageScore: 7.8,
      trend: "+2.3%",
      totalStudents: 248,
      completionRate: "87%",
    },
    bySubject: [
      { subject: "Matemática", score: 8.2, trend: "+3.1%", color: "#1967d2" },
      { subject: "Português", score: 7.9, trend: "+1.8%", color: "#d93025" },
      { subject: "Ciências", score: 7.5, trend: "+2.5%", color: "#188038" },
      { subject: "História", score: 8.0, trend: "+1.2%", color: "#f9ab00" },
    ],
    trends: [
      { week: "Sem 1", score: 7.2 },
      { week: "Sem 2", score: 7.5 },
      { week: "Sem 3", score: 7.8 },
      { week: "Sem 4", score: 8.2 },
    ],
    insights: [
      "Alunos do 9º Ano A têm melhor desempenho em Matemática",
      "5 alunos precisam de atenção especial em Português",
      "Aumento de 15% no engajamento nas atividades online",
    ],
    recommendations: [
      "Revisar conteúdo de frações com 9º Ano B",
      "Implementar mais atividades práticas em Ciências",
      "Agendar aulas de reforço para alunos com dificuldades",
    ],
  };

  // Dados de engajamento
  const engagementData: EngagementData = {
    overall: {
      participation: "92%",
      assignments: "85%",
      discussions: "78%",
      trend: "+5.2%",
    },
    topEngaged: [
      { name: "Ana Silva", participation: "98%", activities: 45 },
      { name: "Carlos Santos", participation: "96%", activities: 42 },
      { name: "Mariana Oliveira", participation: "94%", activities: 40 },
    ],
    lowEngaged: [
      { name: "Pedro Costa", participation: "65%", activities: 20 },
      { name: "João Mendes", participation: "68%", activities: 22 },
      { name: "Luísa Ramos", participation: "70%", activities: 25 },
    ],
  };

  // Dados de presença
  const attendanceData: AttendanceData = {
    overall: {
      attendanceRate: "94%",
      absences: 12,
      late: 8,
      trend: "+1.8%",
    },
    byDay: [
      { day: "Seg", attendance: "96%" },
      { day: "Ter", attendance: "94%" },
      { day: "Qua", attendance: "92%" },
      { day: "Qui", attendance: "95%" },
      { day: "Sex", attendance: "93%" },
    ],
  };

  const getReportData = () => {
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
  };

  const handleExport = (format: string) => {
    console.log(`Exportando relatório em ${format}`);
    alert(`Relatório exportado em formato ${format}`);
    onExport?.(getReportData());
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
    <div className="p-4 rounded-xl border border-gray-300 bg-white shadow-sm">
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
      <p className="text-sm text-gray-600 mb-1">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );

  const renderPerformanceReport = () => {
    const data = getReportData();

    // Verificar se os dados são do tipo PerformanceData
    if (!isPerformanceData(data)) {
      return <div>Dados de desempenho não disponíveis</div>;
    }

    return (
      <div className="space-y-6">
        {/* Estatísticas Gerais */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            title="Nota Média"
            value={data.overall.averageScore.toFixed(1)}
            icon={Award}
            trend={data.overall.trend}
            color="text-blue-600"
          />
          <StatCard
            title="Taxa de Conclusão"
            value={data.overall.completionRate}
            icon={CheckCircle}
            color="text-green-600"
          />
          <StatCard
            title="Total de Alunos"
            value={data.overall.totalStudents}
            icon={Users}
            color="text-purple-600"
          />
          <StatCard
            title="Tendência"
            value={data.overall.trend}
            icon={TrendingUp}
            color="text-orange-600"
          />
        </div>

        {/* Desempenho por Matéria */}
        <div className="p-4 rounded-xl border border-gray-300 bg-white">
          <h4 className="font-bold mb-4 text-gray-900">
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
                  <span className="text-gray-900">{subject.subject}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-gray-900">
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

        {/* Gráfico de Tendência */}
        <div className="p-4 rounded-xl border border-gray-300 bg-white">
          <h4 className="font-bold mb-4 text-gray-900">
            Tendência de Desempenho
          </h4>
          <div className="h-48 flex items-end gap-2">
            {data.trends.map((item, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-8 rounded-t-lg bg-linear-to-t from-blue-500 to-blue-300 transition-all hover:opacity-80"
                  style={{ height: `${(item.score / 10) * 100}%` }}
                />
                <span className="mt-2 text-xs text-gray-600">{item.week}</span>
                <span className="text-xs font-bold text-gray-900">
                  {item.score.toFixed(1)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Insights e Recomendações */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 rounded-xl border border-gray-300 bg-white">
            <h4 className="font-bold mb-4 flex items-center gap-2 text-gray-900">
              <AlertCircle className="w-5 h-5 text-orange-500" />
              Insights da IA
            </h4>
            <ul className="space-y-3">
              {data.insights.map((insight, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0" />
                  <span className="text-sm text-gray-700">{insight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl border border-gray-300 bg-white">
            <h4 className="font-bold mb-4 flex items-center gap-2 text-gray-900">
              <Target className="w-5 h-5 text-green-500" />
              Recomendações
            </h4>
            <ul className="space-y-3">
              {data.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-2 shrink-0" />
                  <span className="text-sm text-gray-700">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  };

  const renderEngagementReport = () => {
    const data = getReportData();

    // Verificar se os dados são do tipo EngagementData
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
            color="text-green-600"
          />
          <StatCard
            title="Atividades Entregues"
            value={data.overall.assignments}
            icon={CheckCircle}
            color="text-blue-600"
          />
          <StatCard
            title="Discussões"
            value={data.overall.discussions}
            icon={BookOpen}
            color="text-purple-600"
          />
          <StatCard
            title="Tendência"
            value={data.overall.trend}
            icon={TrendingUp}
            color="text-orange-600"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 rounded-xl border border-gray-300 bg-white">
            <h4 className="font-bold mb-4 text-gray-900">Mais Engajados</h4>
            <div className="space-y-3">
              {data.topEngaged.map((student, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 hover:bg-gray-50 rounded"
                >
                  <div>
                    <p className="font-medium text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-600">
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

          <div className="p-4 rounded-xl border border-gray-300 bg-white">
            <h4 className="font-bold mb-4 text-gray-900">Precisa de Atenção</h4>
            <div className="space-y-3">
              {data.lowEngaged.map((student, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 hover:bg-gray-50 rounded"
                >
                  <div>
                    <p className="font-medium text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-600">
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
    const data = getReportData();

    // Verificar se os dados são do tipo AttendanceData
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
            color="text-blue-600"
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
            color="text-orange-600"
          />
          <StatCard
            title="Tendência"
            value={data.overall.trend}
            icon={TrendingUp}
            color="text-green-600"
          />
        </div>

        <div className="p-4 rounded-xl border border-gray-300 bg-white">
          <h4 className="font-bold mb-4 text-gray-900">
            Presença por Dia da Semana
          </h4>
          <div className="h-48 flex items-end gap-4">
            {data.byDay.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="relative w-12 h-40 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className="absolute bottom-0 w-full bg-linear-to-t from-blue-500 to-blue-300 transition-all"
                    style={{ height: `${parseInt(day.attendance)}%` }}
                  />
                </div>
                <span className="mt-2 font-medium text-gray-900">
                  {day.day}
                </span>
                <span className="text-sm text-gray-600">{day.attendance}</span>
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
        className={`${
          mode === "modal"
            ? "bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
            : "bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden w-full"
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-300 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-100">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Relatórios com IA
              </h2>
              <p className="text-sm text-gray-600">
                Análise detalhada de desempenho
              </p>
            </div>
          </div>
          {mode === "modal" && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          )}
        </div>

        {/* Controls */}
        <div className="p-4 border-b border-gray-300 bg-gray-50">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-3">
              {/* Tipo de Relatório */}
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-gray-600" />
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value as ReportType)}
                  className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                <Calendar className="w-4 h-4 text-gray-600" />
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value as TimeRange)}
                  className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                <BookOpen className="w-4 h-4 text-gray-600" />
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${showFilters ? "bg-blue-100 text-blue-700" : "bg-white text-gray-700 hover:bg-gray-100"}`}
              >
                <FilterIcon className="w-4 h-4" />
                Filtros
              </button>
            </div>

            {/* Botões de Ação */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleRefresh}
                className="p-2 hover:bg-gray-100 rounded-lg transition text-gray-600"
                title="Atualizar"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button
                onClick={handlePrint}
                className="p-2 hover:bg-gray-100 rounded-lg transition text-gray-600"
                title="Imprimir"
              >
                <Printer className="w-5 h-5" />
              </button>
              <button
                onClick={handleShare}
                className="p-2 hover:bg-gray-100 rounded-lg transition text-gray-600"
                title="Compartilhar"
              >
                <Share2 className="w-5 h-5" />
              </button>
              <div className="relative">
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
                  <Download className="w-4 h-4" />
                  Exportar
                </button>
                <div className="absolute top-full right-0 mt-1 w-40 bg-white border border-gray-300 rounded-lg shadow-lg opacity-0 invisible hover:opacity-100 hover:visible transition-all z-10">
                  <button
                    onClick={() => handleExport("PDF")}
                    className="w-full px-4 py-2 text-sm hover:bg-gray-50 text-left text-gray-900"
                  >
                    PDF
                  </button>
                  <button
                    onClick={() => handleExport("Excel")}
                    className="w-full px-4 py-2 text-sm hover:bg-gray-50 text-left text-gray-900"
                  >
                    Excel
                  </button>
                  <button
                    onClick={() => handleExport("CSV")}
                    className="w-full px-4 py-2 text-sm hover:bg-gray-50 text-left text-gray-900"
                  >
                    CSV
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Filtros Avançados */}
          {showFilters && (
            <div className="mt-4 p-4 bg-white border border-gray-300 rounded-lg">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-900">
                    Data Inicial
                  </label>
                  <input
                    type="date"
                    className="w-full p-2 border border-gray-300 rounded-lg text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-900">
                    Data Final
                  </label>
                  <input
                    type="date"
                    className="w-full p-2 border border-gray-300 rounded-lg text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-900">
                    Nota Mínima
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    className="w-full p-2 border border-gray-300 rounded-lg text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-900">
                    Status
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-lg text-gray-900">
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
        <div className="p-4 border-t border-gray-300 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-100">
              <BarChart3 className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-sm text-gray-600">
              {reportType === "performance" &&
                "Relatório gerado com base em dados de desempenho dos alunos"}
              {reportType === "engagement" &&
                "Análise de engajamento nas atividades e participação"}
              {reportType === "attendance" &&
                "Relatório de frequência e presença dos alunos"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            Atualizado: {new Date().toLocaleDateString("pt-BR")}
          </div>
        </div>
      </div>
    </div>
  );
}
