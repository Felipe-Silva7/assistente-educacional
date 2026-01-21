import { useState } from "react";
import {
  Plus,
  Search,
  MoreVertical,
  Calendar,
  Trash2,
  Edit,
  FileText,
  X,
  BookOpen,
} from "lucide-react";

interface ActivityData {
  id: string;
  title: string;
  type: "homework" | "exam" | "project" | "review";
  subject: string;
  school: string;
  class: string;
  dueDate: string;
  status: "active" | "completed" | "pending";
}

const SCHOOLS = ["Escola Estadual Modelo", "Colégio Futuro", "Escola Criativa"];
const CLASSES_BY_SCHOOL: Record<string, string[]> = {
  "Escola Estadual Modelo": ["9º Ano A", "9º Ano B", "8º Ano A"],
  "Colégio Futuro": ["7º Ano C", "6º Ano A"],
  "Escola Criativa": ["1º EM A", "2º EM B"],
};

export default function ActivitiesManager() {
  const [activities, setActivities] = useState<ActivityData[]>([
    {
      id: "1",
      title: "Prova de Geometria",
      type: "exam",
      subject: "Matemática",
      school: "Escola Estadual Modelo",
      class: "9º Ano A",
      dueDate: "2025-01-20",
      status: "active",
    },
    {
      id: "2",
      title: "Redação sobre Modernismo",
      type: "homework",
      subject: "Português",
      school: "Colégio Futuro",
      class: "7º Ano C",
      dueDate: "2025-01-22",
      status: "pending",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<ActivityData | null>(
    null,
  );

  // Form State
  const [formData, setFormData] = useState<{
    title: string;
    type: ActivityData["type"];
    subject: string;
    school: string;
    class: string;
    dueDate: string;
  }>({
    title: "",
    type: "homework",
    subject: "",
    school: "",
    class: "",
    dueDate: "",
  });

  const filteredActivities = activities.filter(
    (a) =>
      a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.class.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.school.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleOpenModal = (activity?: ActivityData) => {
    if (activity) {
      setEditingActivity(activity);
      setFormData({
        title: activity.title,
        type: activity.type,
        subject: activity.subject,
        school: activity.school,
        class: activity.class,
        dueDate: activity.dueDate,
      });
    } else {
      setEditingActivity(null);
      setFormData({
        title: "",
        type: "homework",
        subject: "",
        school: "",
        class: "",
        dueDate: "",
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingActivity) {
      setActivities(
        activities.map((a) =>
          a.id === editingActivity.id
            ? { ...a, ...formData, status: a.status }
            : a,
        ),
      );
    } else {
      const newActivity: ActivityData = {
        id: Date.now().toString(),
        ...formData,
        status: "active",
      };
      setActivities([...activities, newActivity]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Tem certeza que deseja excluir esta atividade?")) {
      setActivities(activities.filter((a) => a.id !== id));
    }
  };

  const getTypeLabel = (type: ActivityData["type"]) => {
    switch (type) {
      case "exam":
        return "Prova";
      case "homework":
        return "Tarefa";
      case "project":
        return "Trabalho";
      case "review":
        return "Revisão";
      default:
        return type;
    }
  };

  const getTypeColor = (type: ActivityData["type"]) => {
    switch (type) {
      case "exam":
        return "text-red-600 bg-red-50";
      case "homework":
        return "text-blue-600 bg-blue-50";
      case "project":
        return "text-purple-600 bg-purple-50";
      case "review":
        return "text-green-600 bg-green-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <div
      className="bg-(--card-bg) rounded-xl shadow-sm border"
      style={{ borderColor: "var(--border-color)" }}
    >
      <div
        className="p-6 border-b"
        style={{ borderColor: "var(--border-color)" }}
      >
        {/* Actions Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-96">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
              style={{ color: "var(--text-tertiary)" }}
            />
            <input
              type="text"
              placeholder="Buscar atividade, turma ou escola..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition bg-(--input-bg) text-(--text-primary)"
              style={{ borderColor: "var(--border-color)" }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-6 py-2 rounded-lg text-white font-medium hover:shadow-md transition w-full md:w-auto justify-center bg-orange-600 hover:bg-orange-700"
          >
            <Plus className="w-5 h-5" />
            Nova Atividade
          </button>
        </div>
      </div>

      <div className="p-6">
        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredActivities.map((activity) => (
            <div
              key={activity.id}
              className="bg-(--card-bg) rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition group"
              style={{ borderColor: "var(--border-color)" }}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(
                      activity.type,
                    )}`}
                  >
                    {getTypeLabel(activity.type)}
                  </span>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                    <button
                      onClick={() => handleOpenModal(activity)}
                      className="p-2 hover:bg-(--bg-accent) rounded-full transition"
                    >
                      <Edit className="w-4 h-4 text-(--text-tertiary)" />
                    </button>
                    <button
                      onClick={() => handleDelete(activity.id)}
                      className="p-2 hover:bg-red-50 rounded-full transition"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>

                <h3
                  className="text-lg font-bold mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {activity.title}
                </h3>
                <p className="text-sm text-(--text-tertiary) mb-4">
                  {activity.subject}
                </p>

                <div className="space-y-3 text-sm text-(--text-tertiary) border-t pt-4">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-(--text-tertiary)" />
                    <span className="font-medium text-(--text-primary)">
                      {activity.school}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 pl-6">
                    <span className="bg-(--bg-accent) px-2 py-0.5 rounded text-xs text-(--text-secondary)">
                      {activity.class}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-(--text-tertiary)" />
                    <span>Entrega: {activity.dueDate}</span>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button className="text-sm font-medium text-orange-600 hover:text-orange-700 hover:underline flex items-center gap-1">
                    Ver Detalhes <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredActivities.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-(--bg-accent) rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-10 h-10 text-(--text-tertiary)" />
            </div>
            <h3 className="text-xl font-medium text-(--text-primary) mb-2">
              Nenhuma atividade encontrada
            </h3>
            <p className="text-(--text-tertiary)">
              Tente buscar por outro termo ou crie uma nova atividade.
            </p>
          </div>
        )}
      </div>

      {/* Modal - Create/Edit Activity */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-(--card-bg) rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh]">
            <div
              className="px-6 py-4 border-b flex justify-between items-center shrink-0"
              style={{ borderColor: "var(--border-color)" }}
            >
              <h3 className="text-lg font-semibold text-(--text-primary)">
                {editingActivity ? "Editar Atividade" : "Nova Atividade"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-(--text-tertiary) hover:text-(--text-secondary)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto flex-1">
              <div>
                <label className="block text-sm font-medium text-(--text-secondary) mb-1">
                  Título da Atividade
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-(--border-color) rounded-lg focus:ring-2 focus:ring-orange-500 outline-none bg-(--input-bg) text-(--text-primary)"
                  placeholder="Ex: Prova Mensal de Matemática"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-(--text-secondary) mb-1">
                    Matéria
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-(--border-color) rounded-lg focus:ring-2 focus:ring-orange-500 outline-none bg-(--input-bg) text-(--text-primary)"
                    placeholder="Ex: Matemática"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-(--text-secondary) mb-1">
                    Tipo
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        type: e.target.value as ActivityData["type"],
                      })
                    }
                    className="w-full px-3 py-2 border border-(--border-color) rounded-lg focus:ring-2 focus:ring-orange-500 outline-none bg-(--input-bg) text-(--text-primary)"
                  >
                    <option value="homework">Tarefa de Casa</option>
                    <option value="exam">Prova</option>
                    <option value="project">Trabalho</option>
                    <option value="review">Revisão</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-(--text-secondary) mb-1">
                  Escola (Vínculo)
                </label>
                <select
                  value={formData.school}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      school: e.target.value,
                      class: "",
                    })
                  }
                  className="w-full px-3 py-2 border border-(--border-color) rounded-lg focus:ring-2 focus:ring-orange-500 outline-none bg-(--input-bg) text-(--text-primary)"
                >
                  <option value="">Selecione uma escola...</option>
                  {SCHOOLS.map((school) => (
                    <option key={school} value={school}>
                      {school}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-(--text-secondary) mb-1">
                  Turma (Vínculo)
                </label>
                <select
                  value={formData.class}
                  onChange={(e) =>
                    setFormData({ ...formData, class: e.target.value })
                  }
                  disabled={!formData.school}
                  className="w-full px-3 py-2 border border-(--border-color) rounded-lg focus:ring-2 focus:ring-orange-500 outline-none disabled:bg-(--bg-secondary) disabled:cursor-not-allowed bg-(--input-bg) text-(--text-primary)"
                >
                  <option value="">
                    {formData.school
                      ? "Selecione uma turma..."
                      : "Selecione uma escola primeiro"}
                  </option>
                  {formData.school &&
                    CLASSES_BY_SCHOOL[formData.school]?.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-(--text-secondary) mb-1">
                  Data de Entrega
                </label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) =>
                    setFormData({ ...formData, dueDate: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-(--border-color) rounded-lg focus:ring-2 focus:ring-orange-500 outline-none bg-(--input-bg) text-(--text-primary)"
                />
              </div>
            </div>

            <div className="px-6 py-4 bg-(--bg-secondary) flex justify-end gap-3 shrink-0">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-(--text-secondary) font-medium hover:bg-(--bg-accent) rounded-lg transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                disabled={
                  !formData.title ||
                  !formData.school ||
                  !formData.class ||
                  !formData.subject
                }
                className="px-4 py-2 text-white font-medium rounded-lg transition hover:bg-orange-700 bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Salvar Atividade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
