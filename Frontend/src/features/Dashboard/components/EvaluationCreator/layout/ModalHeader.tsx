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
    <div
      className="no-print px-6 py-4 border-b flex justify-between items-center"
      style={{
        borderColor: "var(--border-color)",
        backgroundColor: "var(--bg-accent)",
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: "rgba(25, 103, 210, 0.1)" }}
        >
          <GraduationCap
            className="w-7 h-7"
            style={{ color: "var(--primary-color)" }}
          />
        </div>
        <div>
          <h2
            className="text-xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            {isPreview ? "Preview - Prova" : "Gerador de Provas com IA"}
          </h2>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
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
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
              style={{
                color: "var(--text-secondary)",
                backgroundColor: "transparent",
              }}
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar
            </button>
            <button
              onClick={onDownloadPDF}
              className="flex items-center gap-2 px-6 py-2 text-white font-semibold rounded-lg hover:opacity-90 transition-all shadow-md"
              style={{ backgroundColor: "var(--primary-color)" }}
            >
              <Download className="w-5 h-5" />
              Baixar PDF
            </button>
          </>
        )}

        <button
          onClick={onClose}
          className="p-2 rounded-lg transition-all"
          style={{ color: "var(--text-secondary)" }}
        >
          <X className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
