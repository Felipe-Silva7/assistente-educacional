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
          className="block text-sm font-semibold mb-2"
          style={{ color: "var(--text-primary)" }}
        >
          Título/Tema da Avaliação
        </label>
        <input
          type="text"
          placeholder="Ex: Álgebra e Funções do 1º Grau"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          className="w-full rounded-lg border p-3 focus:ring-2 outline-none font-medium"
          style={{
            borderColor: "var(--border-color)",
            backgroundColor: "var(--card-bg)",
            color: "var(--text-primary)",
          }}
        />
      </div>

      <div>
        <label
          className="block text-sm font-semibold mb-2"
          style={{ color: "var(--text-primary)" }}
        >
          Pontuação Máxima
        </label>
        <input
          type="number"
          step="0.5"
          min="0"
          value={weight}
          onChange={(e) => onWeightChange(e.target.value)}
          className="w-full rounded-lg border p-3 focus:ring-2 outline-none"
          style={{
            borderColor: "var(--border-color)",
            backgroundColor: "var(--card-bg)",
            color: "var(--text-primary)",
          }}
        />
      </div>

      <div>
        <label
          className="block text-sm font-semibold mb-2"
          style={{ color: "var(--text-primary)" }}
        >
          Data da Aplicação
        </label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => onDateChange(e.target.value)}
          className="w-full rounded-lg border p-3 focus:ring-2 outline-none"
          style={{
            borderColor: "var(--border-color)",
            backgroundColor: "var(--card-bg)",
            color: "var(--text-primary)",
          }}
        />
      </div>
    </>
  );
};
