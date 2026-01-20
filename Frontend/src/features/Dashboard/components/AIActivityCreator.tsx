import { useState } from "react";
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
}

export default function AIActivityCreator({
  onClose,
  onSave,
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

  const classes = ["9º Ano A", "8º Ano B", "7º Ano C", "9º Ano B"];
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
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="px-6 py-4 border-b-2 border-gray-200/70 flex justify-between items-center bg-gray-50 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-pink-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800">
              Criar Atividade com IA
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Turma
              </label>
              <select
                value={formData.class}
                onChange={(e) =>
                  setFormData({ ...formData, class: e.target.value })
                }
                className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none"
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Data de Entrega
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) =>
                    setFormData({ ...formData, dueDate: e.target.value })
                  }
                  className="w-full rounded-lg border-gray-300 border p-2.5 pl-10 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none"
                />
              </div>
            </div>

            <div className="col-span-full">
              <div className="flex justify-between items-center mb-4 p-4 bg-pink-50 rounded-xl border border-pink-100">
                <div>
                  <h3 className="font-semibold text-pink-900">
                    Assistente de IA
                  </h3>
                  <p className="text-sm text-pink-700">
                    Explique o tema e deixe a IA criar os exercícios para você.
                  </p>
                </div>
                <button
                  onClick={handleGenerateAI}
                  disabled={loading || !formData.class}
                  className="px-4 py-2 bg-pink-600 text-white rounded-lg font-medium hover:bg-pink-700 transition flex items-center gap-2 disabled:opacity-50 shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  {loading ? "Gerando..." : "Gerar com IA"}
                </button>
              </div>
            </div>

            <div className="col-span-full">
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Título da Atividade (ou tema para IA)"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none font-medium"
                />

                <textarea
                  rows={8}
                  placeholder="Descreva o que você quer que a IA gere..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none resize-none text-sm leading-relaxed"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t-2 border-gray-200/70 flex justify-end gap-3 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-200 rounded-lg transition"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={!formData.title || !formData.class || !formData.dueDate}
            className="px-6 py-2 bg-pink-600 text-white font-medium rounded-lg hover:bg-pink-700 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            Salvar Atividade
          </button>
        </div>
      </div>
    </div>
  );
}
