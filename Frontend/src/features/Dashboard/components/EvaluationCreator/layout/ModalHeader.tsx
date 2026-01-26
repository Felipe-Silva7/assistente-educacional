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
      className={`no-print px-6 py-4 border-b ${
        isDark
          ? "border-gray-700 bg-gray-700/30"
          : "border-gray-200 bg-gradient-to-r from-indigo-50 to-purple-50"
      } flex justify-between items-center`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-12 h-12 rounded-xl ${
            isDark ? "bg-indigo-900/50" : "bg-indigo-100"
          } flex items-center justify-center`}
        >
          <GraduationCap
            className={`w-7 h-7 ${isDark ? "text-indigo-400" : "text-indigo-600"}`}
          />
        </div>
        <div>
          <h2
            className={`text-xl font-bold ${
              isDark ? "text-gray-100" : "text-gray-900"
            }`}
          >
            {isPreview ? "Preview - Prova" : "Gerador de Provas com IA"}
          </h2>
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
          >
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
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isDark
                  ? "text-gray-400 hover:text-gray-100 hover:bg-gray-700"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar
            </button>
            <button
              onClick={onDownloadPDF}
              className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all shadow-md"
            >
              <Download className="w-5 h-5" />
              Baixar PDF
            </button>
          </>
        )}

        <button
          onClick={onClose}
          className={`p-2 rounded-lg transition-all ${
            isDark
              ? "hover:bg-gray-700 text-gray-400 hover:text-gray-100"
              : "hover:bg-gray-100 text-gray-500 hover:text-gray-900"
          }`}
        >
          <X className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
