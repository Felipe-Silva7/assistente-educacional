import React from "react";
import { Zap } from "lucide-react";

interface QuestionsCustomizationSectionProps {
  isDark: boolean;
  numberOfQuestions: string;
  difficulty: "easy" | "medium" | "hard";
  customPrompt: string;
  onNumberOfQuestionsChange: (value: string) => void;
  onDifficultyChange: (value: "easy" | "medium" | "hard") => void;
  onCustomPromptChange: (value: string) => void;
}

export const QuestionsCustomizationSection: React.FC<
  QuestionsCustomizationSectionProps
> = ({
  isDark,
  numberOfQuestions,
  difficulty,
  customPrompt,
  onNumberOfQuestionsChange,
  onDifficultyChange,
  onCustomPromptChange,
}) => {
  return (
    <div
      className="col-span-full rounded-xl p-4 border"
      style={{
        backgroundColor: "var(--bg-accent)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5" style={{ color: "var(--primary-color)" }} />
        <label
          className="text-sm font-semibold"
          style={{ color: "var(--text-secondary)" }}
        >
          ⚙️ Customização da Prova
        </label>
      </div>

      <div className="space-y-4">
        {/* Número de Questões */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label
              className="text-sm font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              📊 Número de Questões
            </label>
            <span
              className="text-lg font-bold"
              style={{ color: "var(--primary-color)" }}
            >
              {numberOfQuestions || "5"}
            </span>
          </div>
          <input
            type="range"
            min="3"
            max="15"
            step="1"
            value={numberOfQuestions || "5"}
            onChange={(e) => onNumberOfQuestionsChange(e.target.value)}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-gray-300"
            style={{ accentColor: "var(--primary-color)" }}
          />
          <div
            className="flex justify-between text-xs mt-1"
            style={{ color: "var(--text-tertiary)" }}
          >
            <span>3 questões</span>
            <span>15 questões</span>
          </div>
        </div>

        {/* Dificuldade */}
        <div>
          <label
            className="text-sm font-medium block mb-3"
            style={{ color: "var(--text-secondary)" }}
          >
            🎯 Nível de Dificuldade
          </label>
          <div className="flex gap-3">
            {[
              { value: "easy", label: "😊 Fácil", color: "bg-green-500" },
              { value: "medium", label: "😐 Médio", color: "bg-yellow-500" },
              { value: "hard", label: "😤 Difícil", color: "bg-red-500" },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() =>
                  onDifficultyChange(option.value as "easy" | "medium" | "hard")
                }
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  difficulty === option.value
                    ? `${option.color} text-white shadow-lg scale-105`
                    : ""
                }`}
                style={
                  difficulty !== option.value
                    ? {
                        backgroundColor: "var(--card-bg)",
                        color: "var(--text-primary)",
                      }
                    : undefined
                }
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Customizado */}
        <div>
          <label
            className="text-sm font-medium block mb-2"
            style={{ color: "var(--text-secondary)" }}
          >
            💬 Instruções Customizadas (Opcional)
          </label>
          <textarea
            value={customPrompt}
            onChange={(e) => onCustomPromptChange(e.target.value)}
            placeholder="Ex: 'Inclua mais questões sobre o capítulo 3', 'Use linguagem mais simples', 'Foque em análise e interpretação'"
            className="w-full h-20 px-4 py-3 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-all"
            style={{
              borderColor: "var(--border-color)",
              backgroundColor: "var(--card-bg)",
              color: "var(--text-primary)",
            }}
          />
          <p className="text-xs mt-2" style={{ color: "var(--text-tertiary)" }}>
            Adicione aqui qualquer pedido especial para a geração da prova
          </p>
        </div>
      </div>
    </div>
  );
};
