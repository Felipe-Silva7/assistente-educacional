import React from "react";
import { Plus, Minus } from "lucide-react";

interface QuestionsDistributionSectionProps {
  objetivas: number;
  dissertativas: number;
  onObjetivasChange: (value: number) => void;
  onDissertativasChange: (value: number) => void;
}

export const QuestionsDistributionSection: React.FC<
  QuestionsDistributionSectionProps
> = ({
  objetivas,
  dissertativas,
  onObjetivasChange,
  onDissertativasChange,
}) => {
  const handleDecrement = (current: number) => Math.max(0, current - 1);
  const handleIncrement = (current: number) => current + 1;

  return (
    <div
      className="col-span-full rounded-xl p-4 border"
      style={{
        backgroundColor: "var(--bg-accent)",
        borderColor: "var(--border-color)",
      }}
    >
      <label
        className="block text-sm font-semibold mb-4"
        style={{ color: "var(--text-secondary)" }}
      >
        📊 Distribuição de Questões
      </label>

      <div className="grid grid-cols-2 gap-6">
        {/* Questões Objetivas */}
        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <p
              className="text-xs mb-1"
              style={{ color: "var(--text-tertiary)" }}
            >
              Questões Objetivas
            </p>
            <div
              className="rounded-lg p-4 text-3xl font-bold"
              style={{
                backgroundColor: "var(--card-bg)",
                color: "var(--primary-color)",
              }}
            >
              {objetivas}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onObjetivasChange(handleDecrement(objetivas))}
              className="p-2 rounded-lg transition-all"
              style={{
                backgroundColor: "var(--primary-color)",
                color: "white",
              }}
              title="Diminuir"
            >
              <Minus className="w-4 h-4" />
            </button>
            <input
              type="number"
              min="0"
              max="50"
              value={objetivas}
              onChange={(e) =>
                onObjetivasChange(parseInt(e.target.value, 10) || 0)
              }
              className="w-16 px-2 py-2 rounded-lg border text-center font-semibold"
              style={{
                borderColor: "var(--border-color)",
                backgroundColor: "var(--card-bg)",
                color: "var(--text-primary)",
              }}
            />
            <button
              onClick={() => onObjetivasChange(handleIncrement(objetivas))}
              className="p-2 rounded-lg transition-all"
              style={{
                backgroundColor: "var(--primary-color)",
                color: "white",
              }}
              title="Aumentar"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Questões Dissertativas */}
        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <p
              className="text-xs mb-1"
              style={{ color: "var(--text-tertiary)" }}
            >
              Questões Dissertativas
            </p>
            <div
              className="rounded-lg p-4 text-3xl font-bold"
              style={{
                backgroundColor: "var(--card-bg)",
                color: "var(--primary-color)",
              }}
            >
              {dissertativas}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() =>
                onDissertativasChange(handleDecrement(dissertativas))
              }
              className="p-2 rounded-lg transition-all"
              style={{
                backgroundColor: "var(--primary-color)",
                color: "white",
              }}
              title="Diminuir"
            >
              <Minus className="w-4 h-4" />
            </button>
            <input
              type="number"
              min="0"
              max="50"
              value={dissertativas}
              onChange={(e) =>
                onDissertativasChange(parseInt(e.target.value, 10) || 0)
              }
              className="w-16 px-2 py-2 rounded-lg border text-center font-semibold"
              style={{
                borderColor: "var(--border-color)",
                backgroundColor: "var(--card-bg)",
                color: "var(--text-primary)",
              }}
            />
            <button
              onClick={() =>
                onDissertativasChange(handleIncrement(dissertativas))
              }
              className="p-2 rounded-lg transition-all"
              style={{
                backgroundColor: "var(--primary-color)",
                color: "white",
              }}
              title="Aumentar"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Total */}
      <div
        className="mt-4 text-center p-3 rounded-lg"
        style={{ backgroundColor: "var(--card-bg)" }}
      >
        <p
          className="text-sm font-semibold"
          style={{ color: "var(--text-primary)" }}
        >
          Total:{" "}
          <span style={{ color: "var(--primary-color)" }}>
            {objetivas + dissertativas}
          </span>{" "}
          questões
        </p>
      </div>
    </div>
  );
};
