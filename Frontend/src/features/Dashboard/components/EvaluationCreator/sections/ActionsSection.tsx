import { Sparkles, Loader2 } from "lucide-react";

interface ActionsSectionProps {
  isDark: boolean;
  isGenerating: boolean;
  isFormValid: boolean;
  error: string;
  onGenerateClick: () => void;
}

export const ActionsSection: React.FC<ActionsSectionProps> = ({
  isDark,
  isGenerating,
  isFormValid,
  error,
  onGenerateClick,
}) => {
  return (
    <div className="col-span-full">
      <button
        onClick={onGenerateClick}
        disabled={isGenerating || !isFormValid}
        className="w-full py-4 px-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-6 h-6 animate-spin" />
            Gerando prova com IA...
          </>
        ) : (
          <>
            <Sparkles className="w-6 h-6" />
            Gerar Prova Completa com IA
          </>
        )}
      </button>
      {error && (
        <p
          className={`text-sm mt-3 text-center font-medium ${
            isDark ? "text-red-400" : "text-red-600"
          }`}
        >
          {error}
        </p>
      )}
    </div>
  );
};
