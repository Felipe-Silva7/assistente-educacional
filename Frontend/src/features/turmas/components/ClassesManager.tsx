import { useState } from "react";
import {
  Plus,
  Search,
  MoreVertical,
  Users,
  BookOpen,
  Trash2,
  Edit,
  GraduationCap,
  Calendar,
  X,
} from "lucide-react";

interface ClassData {
  id: string;
  name: string;
  subject: string;
  studentsCount: number;
  schedule: string;
  color: string;
}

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

export default function ClassesManager() {
  const [classes, setClasses] = useState<ClassData[]>([
    {
      id: "1",
      name: "9º Ano A",
      subject: "Matemática",
      studentsCount: 32,
      schedule: "Seg, Qua - 08:00",
      color: "#1967d2",
    },
    {
      id: "2",
      name: "8º Ano B",
      subject: "Português",
      studentsCount: 28,
      schedule: "Ter, Qui - 10:00",
      color: "#188038",
    },
    {
      id: "3",
      name: "7º Ano C",
      subject: "Ciências",
      studentsCount: 30,
      schedule: "Sex - 08:00",
      color: "#f9ab00",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingclass, setEditingClass] = useState<ClassData | null>(null);

  // Form State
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

  const filteredClasses = classes.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (cls?: ClassData) => {
    if (cls) {
      setEditingClass(cls);
      setFormData({
        name: cls.name,
        subject: cls.subject,
        schedule: cls.schedule,
        color: cls.color,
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

  const handleSave = () => {
    if (editingclass) {
      setClasses(
        classes.map((c) =>
          c.id === editingclass.id ? { ...c, ...formData } : c
        )
      );
    } else {
      const newClass: ClassData = {
        id: Date.now().toString(),
        name: formData.name,
        subject: formData.subject,
        schedule: formData.schedule,
        studentsCount: 0,
        color: formData.color,
      };
      setClasses([...classes, newClass]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Tem certeza que deseja excluir esta turma?")) {
      setClasses(classes.filter((c) => c.id !== id));
    }
  };

  return (
    <div
      className="bg-white rounded-xl shadow-sm border"
      style={{ borderColor: "#e0e0e0" }}
    >
      <div className="p-6 border-b" style={{ borderColor: "#e0e0e0" }}>
        {/* Actions Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-96">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
              style={{ color: "#5f6368" }}
            />
            <input
              type="text"
              placeholder="Buscar por nome ou matéria..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition"
              style={{ borderColor: "#dadce0" }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-6 py-2 rounded-lg text-white font-medium hover:shadow-md transition w-full md:w-auto justify-center"
            style={{ backgroundColor: "#1967d2" }}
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
              className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition group"
              style={{ borderColor: "#e0e0e0" }}
            >
              <div className="h-2" style={{ backgroundColor: cls.color }}></div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3
                      className="text-xl font-bold mb-1"
                      style={{ color: "#202124" }}
                    >
                      {cls.name}
                    </h3>
                    <p
                      className="text-sm font-medium"
                      style={{ color: cls.color }}
                    >
                      {cls.subject}
                    </p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                    <button
                      onClick={() => handleOpenModal(cls)}
                      className="p-2 hover:bg-gray-100 rounded-full transition"
                    >
                      <Edit className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(cls.id)}
                      className="p-2 hover:bg-red-50 rounded-full transition"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{cls.studentsCount} Alunos</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{cls.schedule}</span>
                  </div>
                </div>

                <div
                  className="mt-6 pt-4 border-t flex justify-end"
                  style={{ borderColor: "#f0f0f0" }}
                >
                  <button
                    className="text-sm font-medium hover:underline flex items-center gap-1"
                    style={{ color: cls.color }}
                  >
                    Ver Detalhes <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredClasses.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              Nenhuma turma encontrada
            </h3>
            <p className="text-gray-500">
              Tente buscar por outro termo ou crie uma nova turma.
            </p>
          </div>
        )}
      </div>

      {/* Modal - Create/Edit Class */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div
              className="px-6 py-4 border-b flex justify-between items-center"
              style={{ borderColor: "#e0e0e0" }}
            >
              <h3 className="text-lg font-semibold text-gray-800">
                {editingclass ? "Editar Turma" : "Nova Turma"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome da Turma
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 outline-none"
                  style={
                    {
                      borderColor: "#dadce0",
                      "--tw-ring-color": formData.color,
                    } as any
                  }
                  placeholder="Ex: 9º Ano A"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Matéria
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 outline-none"
                  style={
                    {
                      borderColor: "#dadce0",
                      "--tw-ring-color": formData.color,
                    } as any
                  }
                  placeholder="Ex: Matemática"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Horário
                </label>
                <input
                  type="text"
                  value={formData.schedule}
                  onChange={(e) =>
                    setFormData({ ...formData, schedule: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 outline-none"
                  style={
                    {
                      borderColor: "#dadce0",
                      "--tw-ring-color": formData.color,
                    } as any
                  }
                  placeholder="Ex: Seg, Qua - 08:00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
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

            <div className="px-6 py-4 bg-gray-50 flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-200 rounded-lg transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                disabled={!formData.name || !formData.subject}
                className="px-4 py-2 text-white font-medium rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: formData.color }}
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
