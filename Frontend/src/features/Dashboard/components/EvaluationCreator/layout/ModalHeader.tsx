import { X, Download, ArrowLeft, GraduationCap } from "lucide-react";
import type { Step } from "../types";

interface ModalHeaderProps {
  isDark: boolean;
  step: Step;
  onStepChange: (step: Step) => void;
  onDownloadPDF: () => void;
  onClose: () => void;
}

export const ModalHeader: React.FC<ModalHeaderProps> = ({
  isDark,
  step,
  onStepChange,
  onDownloadPDF,
  onClose,
}) => {
  const isPreview = step === "preview";

  return (
    <div className="no-print px-6 py-4 border-b border-(--border-color) bg-(--bg-secondary) flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-(--bg-accent) flex items-center justify-center">
          <GraduationCap className="w-7 h-7 text-(--primary-color)" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-(--text-primary)">
            {isPreview ? "Preview - Prova" : "Gerador de Provas com IA"}
          </h2>
          <p className="text-sm text-(--text-tertiary)">
            {isPreview
              ? "Visualização da prova gerada"
              : "Crie avaliações alinhadas à BNCC em segundos"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {isPreview && (
          <>
            <button
              onClick={() => onStepChange("form")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-accent)"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar
            </button>
            <button
              onClick={onDownloadPDF}
              className="flex items-center gap-2 px-6 py-2 bg-(--primary-color) text-white font-semibold rounded-lg hover:opacity-90 transition-all shadow-md"
            >
              <Download className="w-5 h-5" />
              Baixar PDF
            </button>
          </>
        )}

        <button
          onClick={onClose}
          className="p-2 rounded-lg transition-all hover:bg-(--bg-accent) text-(--text-tertiary) hover:text-(--text-primary)"
        >
          <X className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
