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
      <label className="block text-sm font-semibold text-(--text-secondary) mb-3">
        Tipo de Avaliação
      </label>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {evaluationTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => onTypeChange(type.id)}
            className={`p-3 rounded-xl border transition-all flex flex-col items-center gap-2 group ${
              selectedType === type.id
                ? "border-(--primary-color) bg-(--bg-accent) text-(--primary-color) shadow-sm"
                : "border-(--border-color) bg-(--card-bg) text-(--text-tertiary) hover:border-(--primary-color) hover:text-(--text-secondary)"
            }`}
          >
            <type.icon
              className={`w-5 h-5 transition-colors ${
                selectedType === type.id
                  ? "text-(--primary-color)"
                  : "text-(--text-tertiary) group-hover:text-(--primary-color)"
              }`}
            />
            <span className="text-xs font-bold text-center">{type.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
