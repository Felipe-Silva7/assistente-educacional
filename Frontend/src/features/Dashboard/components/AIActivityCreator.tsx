import { useState, useEffect } from "react";
import {
  X,
  Sparkles,
  FileText,
  Calendar,
  BookOpen,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface AIActivityCreatorProps {
  onClose: () => void;
  onSave?: (activity: any) => void;
  initialData?: {
    title?: string;
    description?: string;
  };
  classes?: string[];
  subjects?: string[];
}

export default function AIActivityCreator({
  onClose,
  onSave,
  initialData,
  classes = [],
  subjects = [],
}: AIActivityCreatorProps) {
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    class: "",
    type: "homework",
    dueDate: "",
    description: "",
  });

  // Effect to apply initialData
  // Effect to apply initialData
  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({ ...prev, ...initialData }));
    }
  }, [initialData]);

  const types = [
    { id: "homework", label: "Tarefa de Casa", icon: FileText },
    { id: "exam", label: "Prova", icon: AlertCircle },
    { id: "project", label: "Trabalho", icon: BookOpen },
    { id: "review", label: "Revisão", icon: CheckCircle2 },
  ];

  const handleGenerateAI = () => {
    if (!formData.class) return;

    setLoading(true);
    // Simulating AI generation
    setTimeout(() => {
      setFormData((prev) => ({
        ...prev,
        title: `Atividade de IA - ${formData.class}`,
        description:
          "Conteúdo gerado automaticamente pela IA baseado no currículo da turma.\n\nQuestão 1: ...\nQuestão 2: ...\nQuestão 3: ...",
      }));
      setLoading(false);
      setGenerated(true);
    }, 1500);
  };

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-(--card-bg) rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden border border-(--border-color) animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-(--border-color) flex justify-between items-center bg-(--bg-secondary) shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-(--bg-accent) flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-(--primary-color)" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-(--text-primary)">
                Criar Atividade com IA
              </h2>
              <p className="text-sm text-(--text-tertiary)">
                Gere exercícios personalizados em segundos
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-(--bg-accent) text-(--text-tertiary) hover:text-(--text-primary) transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="col-span-1">
              <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
                Turma
              </label>
              <select
                value={formData.class}
                onChange={(e) =>
                  setFormData({ ...formData, class: e.target.value })
                }
                className="w-full rounded-lg border border-(--border-color) p-3 focus:ring-2 focus:ring-(--primary-color) focus:border-(--primary-color) outline-none bg-(--card-bg) text-(--text-primary) transition-all"
              >
                <option value="">Selecione uma turma...</option>
                {classes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-1">
              <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
                Data de Entrega
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) =>
                    setFormData({ ...formData, dueDate: e.target.value })
                  }
                  className="w-full rounded-lg border border-(--border-color) p-3 pl-10 focus:ring-2 focus:ring-(--primary-color) focus:border-(--primary-color) outline-none bg-(--card-bg) text-(--text-primary) transition-all"
                />
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-(--text-tertiary)" />
              </div>
            </div>

            <div className="col-span-full">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-4 bg-(--bg-accent) rounded-xl border border-(--border-color)">
                <div className="flex-1">
                  <h3 className="font-bold text-(--text-primary) flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-(--primary-color)" />
                    Assistente de IA
                  </h3>
                  <p className="text-sm text-(--text-tertiary)">
                    Explique o tema e deixe a IA criar os exercícios para você
                    automaticamente.
                  </p>
                </div>
                <button
                  onClick={handleGenerateAI}
                  disabled={loading || !formData.class}
                  className="w-full md:w-auto px-6 py-2.5 bg-(--primary-color) text-white rounded-lg font-bold hover:opacity-90 transition shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Sparkles className="w-5 h-5" />
                  {loading ? "Gerando..." : "Gerar com IA"}
                </button>
              </div>
            </div>

            <div className="col-span-full space-y-4">
              <div>
                <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
                  Título da Atividade
                </label>
                <input
                  type="text"
                  placeholder="Ex: Exercícios de Geometria Plana"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full rounded-lg border border-(--border-color) p-3 focus:ring-2 focus:ring-(--primary-color) focus:border-(--primary-color) outline-none font-medium bg-(--card-bg) text-(--text-primary) transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
                  Descrição / Instruções
                </label>
                <textarea
                  rows={6}
                  placeholder="Descreva o que você quer que a IA gere ou cole instruções específicas..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full rounded-lg border border-(--border-color) p-4 focus:ring-2 focus:ring-(--primary-color) focus:border-(--primary-color) outline-none resize-none text-sm leading-relaxed bg-(--card-bg) text-(--text-primary) transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-(--bg-secondary) border-t border-(--border-color) flex justify-end gap-3 shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2 text-(--text-secondary) font-bold hover:bg-(--bg-accent) rounded-lg transition"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={!formData.title || !formData.class || !formData.dueDate}
            className="px-8 py-2 bg-(--primary-color) text-white font-bold rounded-lg hover:opacity-90 transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            Salvar Atividade
          </button>
        </div>
      </div>
    </div>
  );
}
