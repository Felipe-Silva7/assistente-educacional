import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../../app/AuthContext";
import {
  Plus,
  Search,
  MoreVertical,
  Users,
  Trash2,
  Edit,
  GraduationCap,
  Calendar,
  X,
} from "lucide-react";
import StudentsManager from "./StudentsManager";
import {
  createClass,
  deleteClass,
  getClasses,
  getEnrollments,
  updateClass,
  type ClassData,
} from "../../../lib/api";

const COLORS = [
  "#1967d2", // Blue
  "#188038", // Green
  "#f9ab00", // Yellow
  "#d93025", // Red
  "#9334e6", // Purple
  "#e37400", // Orange
  "#0097a7", // Cyan
  "#f06292", // Pink
];

interface ClassesManagerProps {
  onClassClick?: (className: string) => void;
}

export default function ClassesManager({ onClassClick }: ClassesManagerProps) {
  const { token } = useAuth();
  const [classes, setClasses] = useState<ClassData[]>([]);
  const [enrollmentCountByClassId, setEnrollmentCountByClassId] = useState<
    Record<string, number>
  >({});
  const [loading, setLoading] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isStudentsModalOpen, setIsStudentsModalOpen] = useState(false);
  const [selectedClassForStudents, setSelectedClassForStudents] =
    useState<ClassData | null>(null);
  const [editingclass, setEditingClass] = useState<ClassData | null>(null);

  const [formData, setFormData] = useState<{
    name: string;
    subject: string;
    schedule: string;
    color: string;
  }>({
    name: "",
    subject: "",
    schedule: "",
    color: COLORS[0] || "#1967d2",
  });

  const fetchData = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const [cls, enrollments] = await Promise.all([
        getClasses(token),
        getEnrollments(token),
      ]);
      const counts: Record<string, number> = {};
      enrollments.forEach((e) => {
        counts[e.class_id] = (counts[e.class_id] || 0) + 1;
      });
      setEnrollmentCountByClassId(counts);
      setClasses(cls);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const filteredClasses = useMemo(() => {
    return classes.filter((c) => {
      const subject = c.subject || "";
      return (
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        subject.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  }, [classes, searchTerm]);

  const handleOpenModal = (cls?: ClassData) => {
    if (cls) {
      setEditingClass(cls);
      setFormData({
        name: cls.name,
        subject: cls.subject || "",
        schedule: cls.schedule || "",
        color: cls.color || (COLORS[0] || "#1967d2"),
      });
    } else {
      setEditingClass(null);
      setFormData({
        name: "",
        subject: "",
        schedule: "",
        color: COLORS[0] || "#1967d2",
      });
    }
    setIsModalOpen(true);
  };

  const inferGradeYear = (name: string) => {
    const match = name.match(/(\d+)/);
    if (!match) return 1;
    const n = Number(match[1]);
    return Number.isFinite(n) && n > 0 ? n : 1;
  };

  const inferSchoolLevel = (gradeYear: number) => {
    return gradeYear <= 9 ? "fundamental" : "medio";
  };

  const handleSave = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const subject = formData.subject.trim();
      const schedule = formData.schedule.trim();
      const payload = {
        name: formData.name.trim(),
        subject: subject || undefined,
        schedule: schedule || undefined,
        color: formData.color,
      };
      if (editingclass) {
        const updated = await updateClass(
          editingclass.id,
          payload,
          token,
        );
        setClasses((prev) =>
          prev.map((c) => (c.id === editingclass.id ? updated : c)),
        );
      } else {
        const gradeYear = inferGradeYear(formData.name);
        const created = await createClass(
          {
            ...payload,
            grade_year: gradeYear,
            school_level: inferSchoolLevel(gradeYear),
            school_year: new Date().getFullYear(),
          },
          token,
        );
        setClasses((prev) => [...prev, created]);
      }
      setIsModalOpen(false);
      fetchData();
    } catch (e) {
      console.error(e);
      alert("Erro ao salvar turma.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Tem certeza que deseja excluir esta turma?")) return;
    if (!token) return;
    (async () => {
      try {
        setLoading(true);
        await deleteClass(id, token);
        setClasses((prev) => prev.filter((c) => c.id !== id));
      } catch (e) {
        console.error(e);
        alert("Erro ao excluir turma.");
      } finally {
        setLoading(false);
      }
    })();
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
              placeholder="Buscar por nome ou matéria..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition bg-(--input-bg) text-(--text-primary)"
              style={{ borderColor: "var(--border-color)" }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-6 py-2 rounded-lg text-white font-medium hover:shadow-md transition w-full md:w-auto justify-center"
            style={{ backgroundColor: "var(--primary-color)" }}
          >
            <Plus className="w-5 h-5" />
            Nova Turma
          </button>
        </div>
      </div>

      <div className="p-6">
        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClasses.map((cls) => (
            <div
              key={cls.id}
              onClick={() => onClassClick && onClassClick(cls.name)}
              className="bg-(--card-bg) rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition group cursor-pointer"
              style={{ borderColor: "var(--border-color)" }}
            >
              <div className="h-2" style={{ backgroundColor: cls.color || "var(--primary-color)" }}></div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3
                      className="text-xl font-bold mb-1"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {cls.name}
                    </h3>
                    <p
                      className="text-sm font-medium"
                      style={{ color: cls.color || "var(--primary-color)" }}
                    >
                      {cls.subject || ""}
                    </p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenModal(cls);
                      }}
                      className="p-2 hover:bg-(--bg-accent) rounded-full transition"
                    >
                      <Edit className="w-4 h-4 text-(--text-tertiary)" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(cls.id);
                      }}
                      className="p-2 hover:bg-red-50 rounded-full transition"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-(--text-tertiary)">
                    <Users className="w-4 h-4" />
                    <span>{enrollmentCountByClassId[cls.id] || 0} Alunos</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-(--text-tertiary)">
                    <Calendar className="w-4 h-4" />
                    <span>{cls.schedule || "Sem horário"}</span>
                  </div>
                </div>

                <div
                  className="mt-6 pt-4 border-t flex justify-between items-center"
                  style={{ borderColor: "var(--border-color)" }}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedClassForStudents(cls);
                      setIsStudentsModalOpen(true);
                    }}
                    className="text-sm font-medium hover:bg-(--bg-accent) px-3 py-1.5 rounded-lg transition flex items-center gap-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <Users className="w-4 h-4" /> Alunos
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onClassClick && onClassClick(cls.name);
                    }}
                    className="text-sm font-medium hover:underline flex items-center gap-1"
                    style={{ color: cls.color || "var(--primary-color)" }}
                  >
                    Ver Atividades <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredClasses.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-(--bg-accent) rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-10 h-10 text-(--text-tertiary)" />
            </div>
            <h3 className="text-xl font-medium text-(--text-primary) mb-2">
              Nenhuma turma encontrada
            </h3>
            <p className="text-(--text-tertiary)">
              Tente buscar por outro termo ou crie uma nova turma.
            </p>
          </div>
        )}
      </div>

      {/* Modal - Create/Edit Class */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-(--card-bg) rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div
              className="px-6 py-4 border-b flex justify-between items-center"
              style={{ borderColor: "var(--border-color)" }}
            >
              <h3 className="text-lg font-semibold text-(--text-primary)">
                {editingclass ? "Editar Turma" : "Nova Turma"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-(--text-tertiary) hover:text-(--text-secondary)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-(--text-secondary) mb-1">
                  Nome da Turma
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 outline-none bg-(--input-bg) text-(--text-primary)"
                  style={
                    {
                      borderColor: "var(--border-color)",
                      "--tw-ring-color": formData.color,
                    } as any
                  }
                  placeholder="Ex: 9º Ano A"
                />
              </div>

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
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 outline-none bg-(--input-bg) text-(--text-primary)"
                  style={
                    {
                      borderColor: "var(--border-color)",
                      "--tw-ring-color": formData.color,
                    } as any
                  }
                  placeholder="Ex: Matemática"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-(--text-secondary) mb-1">
                  Horário
                </label>
                <input
                  type="text"
                  value={formData.schedule}
                  onChange={(e) =>
                    setFormData({ ...formData, schedule: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 outline-none bg-(--input-bg) text-(--text-primary)"
                  style={
                    {
                      borderColor: "var(--border-color)",
                      "--tw-ring-color": formData.color,
                    } as any
                  }
                  placeholder="Ex: Seg, Qua - 08:00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-(--text-secondary) mb-2">
                  Cor do Card
                </label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => setFormData({ ...formData, color })}
                      className={`w-8 h-8 rounded-full transition-transform hover:scale-110 ${
                        formData.color === color
                          ? "ring-2 ring-offset-2 ring-gray-400"
                          : ""
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-(--bg-secondary) flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-(--text-secondary) font-medium hover:bg-(--bg-accent) rounded-lg transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                disabled={!formData.name.trim()}
                className="px-4 py-2 text-white font-medium rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: formData.color }}
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Modal - Manage Students */}
      {isStudentsModalOpen && selectedClassForStudents && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-(--card-bg) rounded-xl shadow-xl w-full max-w-2xl h-[80vh] overflow-hidden animate-in fade-in zoom-in duration-200">
            <StudentsManager
              className={selectedClassForStudents.name}
              classId={selectedClassForStudents.id}
              onClose={() => {
                setIsStudentsModalOpen(false);
                setSelectedClassForStudents(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
