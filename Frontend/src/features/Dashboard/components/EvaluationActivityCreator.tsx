import { useState } from "react";
import {
  X,
  FileText,
  Calendar,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  Trophy,
  ClipboardList,
  Target,
  FlaskConical,
} from "lucide-react";

interface EvaluationActivityCreatorProps {
  onClose: () => void;
  onSave?: (activity: any) => void;
}

export default function EvaluationActivityCreator({
  onClose,
  onSave,
}: EvaluationActivityCreatorProps) {
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    class: "",
    type: "monthly_exam",
    weight: "10.0",
    dueDate: "",
    description: "",
  });

  const subjects = [
    "Matemática",
    "Português",
    "História",
    "Geografia",
    "Ciências",
    "Inglês",
    "Artes",
    "Educação Física",
  ];

  const classes = ["9º Ano A", "8º Ano B", "7º Ano C", "9º Ano B"];

  const types = [
    { id: "monthly_exam", label: "Prova Mensal", icon: FileText },
    { id: "bimonthly_exam", label: "Prova Bimestral", icon: AlertCircle },
    { id: "mock_exam", label: "Simulado", icon: ClipboardList },
    { id: "final_project", label: "Trabalho Final", icon: Trophy },
    {
      id: "practical_activity",
      label: "Atividade Prática",
      icon: FlaskConical,
    },
    { id: "quiz", label: "Quiz/Teste", icon: Target },
  ];

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-(--card-bg) rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200 border border-(--border-color)">
        {/* Header */}
        <div className="px-6 py-4 border-b border-(--border-color) flex justify-between items-center bg-(--bg-secondary) shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-(--bg-accent) flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-(--primary-color)" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-(--text-primary)">
                Configurar Avaliação Acadêmica
              </h2>
              <p className="text-xs text-(--text-tertiary)">
                Crie uma atividade avaliativa estruturada
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-(--bg-accent) rounded-lg text-(--text-tertiary) hover:text-(--text-primary) transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Title Section */}
            <div className="col-span-full">
              <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
                Título da Avaliação
              </label>
              <input
                type="text"
                placeholder="Ex: P1 - Álgebra e Funções"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full rounded-lg border-(--border-color) border bg-(--input-bg) p-3 text-(--text-primary) focus:ring-2 focus:ring-(--primary-color) focus:border-(--primary-color) outline-none transition-all font-medium"
              />
            </div>

            {/* Subject Select */}
            <div className="col-span-1">
              <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
                Disciplina
              </label>
              <select
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="w-full rounded-lg border-(--border-color) border bg-(--input-bg) p-3 text-(--text-primary) focus:ring-2 focus:ring-(--primary-color) focus:border-(--primary-color) outline-none transition-all"
              >
                <option value="">Selecione...</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Class Select */}
            <div className="col-span-1">
              <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
                Turma
              </label>
              <select
                value={formData.class}
                onChange={(e) =>
                  setFormData({ ...formData, class: e.target.value })
                }
                className="w-full rounded-lg border-(--border-color) border bg-(--input-bg) p-3 text-(--text-primary) focus:ring-2 focus:ring-(--primary-color) focus:border-(--primary-color) outline-none transition-all"
              >
                <option value="">Selecione...</option>
                {classes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Weight/Points */}
            <div className="col-span-1">
              <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
                Peso / Pontuação Máxima
              </label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={formData.weight}
                onChange={(e) =>
                  setFormData({ ...formData, weight: e.target.value })
                }
                className="w-full rounded-lg border-(--border-color) border bg-(--input-bg) p-3 text-(--text-primary) focus:ring-2 focus:ring-(--primary-color) focus:border-(--primary-color) outline-none transition-all"
              />
            </div>

            {/* Date Picker */}
            <div className="col-span-1">
              <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
                Data da Avaliação
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-(--text-tertiary)" />
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) =>
                    setFormData({ ...formData, dueDate: e.target.value })
                  }
                  className="w-full rounded-lg border-(--border-color) border bg-(--input-bg) p-3 pl-10 text-(--text-primary) focus:ring-2 focus:ring-(--primary-color) focus:border-(--primary-color) outline-none transition-all"
                />
              </div>
            </div>

            {/* Evaluation Types */}
            <div className="col-span-full">
              <label className="block text-sm font-semibold text-(--text-secondary) mb-3">
                Categoria da Avaliação
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {types.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setFormData({ ...formData, type: type.id })}
                    className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                      formData.type === type.id
                        ? "border-(--primary-color) bg-(--bg-accent) text-(--primary-color) shadow-sm"
                        : "border-(--border-color) opacity-70 hover:opacity-100 hover:border-(--primary-hover) bg-(--card-bg) text-(--text-secondary)"
                    }`}
                  >
                    <type.icon
                      className={`w-5 h-5 ${
                        formData.type === type.id
                          ? "text-(--primary-color)"
                          : "text-(--text-tertiary)"
                      }`}
                    />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-center line-clamp-1">
                      {type.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Instructions/Description */}
            <div className="col-span-full">
              <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
                Instruções e Critérios de Avaliação
              </label>
              <textarea
                rows={6}
                placeholder="Descreva as instruções para os alunos, critérios de correção, e tópicos cobrados..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full rounded-lg border-(--border-color) border bg-(--input-bg) p-4 text-(--text-primary) focus:ring-2 focus:ring-(--primary-color) focus:border-(--primary-color) outline-none resize-none text-sm leading-relaxed transition-all"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-(--bg-secondary) border-t border-(--border-color) flex justify-end gap-3 shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2 text-(--text-tertiary) font-semibold hover:text-(--text-primary) hover:bg-(--bg-accent) rounded-xl transition-all"
          >
            Descartar
          </button>
          <button
            onClick={handleSave}
            disabled={
              !formData.title ||
              !formData.class ||
              !formData.dueDate ||
              !formData.subject
            }
            className="px-8 py-2 bg-(--primary-color) text-white font-bold rounded-xl hover:bg-(--primary-hover) transition-all shadow-md disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed flex items-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            Salvar Avaliação
          </button>
        </div>
      </div>
    </div>
  );
}
