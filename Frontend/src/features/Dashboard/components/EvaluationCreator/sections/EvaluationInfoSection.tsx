interface EvaluationInfoSectionProps {
  isDark: boolean;
  title: string;
  weight: string;
  dueDate: string;
  onTitleChange: (value: string) => void;
  onWeightChange: (value: string) => void;
  onDateChange: (value: string) => void;
}

export const EvaluationInfoSection: React.FC<EvaluationInfoSectionProps> = ({
  isDark,
  title,
  weight,
  dueDate,
  onTitleChange,
  onWeightChange,
  onDateChange,
}) => {
  return (
    <>
      <div className="col-span-full">
        <label
          className={`block text-sm font-semibold ${
            isDark ? "text-gray-300" : "text-gray-700"
          } mb-2`}
        >
          Título/Tema da Avaliação
        </label>
        <input
          type="text"
          placeholder="Ex: Álgebra e Funções do 1º Grau"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          className={`w-full rounded-lg border ${
            isDark
              ? "border-gray-700 bg-gray-700/50 text-gray-100 focus:ring-indigo-400"
              : "border-gray-300 bg-white text-gray-900 focus:ring-indigo-500"
          } p-3 focus:ring-2 outline-none font-medium`}
        />
      </div>

      <div>
        <label
          className={`block text-sm font-semibold ${
            isDark ? "text-gray-300" : "text-gray-700"
          } mb-2`}
        >
          Pontuação Máxima
        </label>
        <input
          type="number"
          step="0.5"
          min="0"
          value={weight}
          onChange={(e) => onWeightChange(e.target.value)}
          className={`w-full rounded-lg border ${
            isDark
              ? "border-gray-700 bg-gray-700/50 text-gray-100 focus:ring-indigo-400"
              : "border-gray-300 bg-white text-gray-900 focus:ring-indigo-500"
          } p-3 focus:ring-2 outline-none`}
        />
      </div>

      <div>
        <label
          className={`block text-sm font-semibold ${
            isDark ? "text-gray-300" : "text-gray-700"
          } mb-2`}
        >
          Data da Aplicação
        </label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => onDateChange(e.target.value)}
          className={`w-full rounded-lg border ${
            isDark
              ? "border-gray-700 bg-gray-700/50 text-gray-100 focus:ring-indigo-400"
              : "border-gray-300 bg-white text-gray-900 focus:ring-indigo-500"
          } p-3 focus:ring-2 outline-none`}
        />
      </div>
    </>
  );
};
