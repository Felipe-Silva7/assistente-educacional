import type { EvaluationType, EvaluationType_Option } from "../types";

interface EvaluationTypeSectionProps {
  isDark: boolean;
  selectedType: EvaluationType;
  evaluationTypes: EvaluationType_Option[];
  onTypeChange: (type: EvaluationType) => void;
}

export const EvaluationTypeSection: React.FC<EvaluationTypeSectionProps> = ({
  isDark,
  selectedType,
  evaluationTypes,
  onTypeChange,
}) => {
  return (
    <div className="col-span-full">
      <label
        className={`block text-sm font-semibold ${
          isDark ? "text-gray-300" : "text-gray-700"
        } mb-3`}
      >
        Tipo de Avaliação
      </label>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {evaluationTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => onTypeChange(type.id)}
            className={`p-3 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
              selectedType === type.id
                ? isDark
                  ? "border-indigo-500 bg-indigo-900/40 text-indigo-400 shadow-sm"
                  : "border-indigo-500 bg-indigo-50 text-indigo-600 shadow-sm"
                : isDark
                  ? "border-gray-700 hover:border-gray-600 bg-gray-700/30 text-gray-400"
                  : "border-gray-200 hover:border-indigo-300 bg-white text-gray-600"
            }`}
          >
            <type.icon className="w-5 h-5" />
            <span className="text-xs font-bold text-center">{type.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
