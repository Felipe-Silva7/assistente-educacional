/**
 * Componente CustomInstructionsSection - Seção de instruções personalizadas
 */

import React from "react";
import { FormData } from "../types";

interface CustomInstructionsSectionProps {
  formData: FormData;
  onFormChange: (field: keyof FormData, value: any) => void;
}

export function CustomInstructionsSection({
  formData,
  onFormChange,
}: CustomInstructionsSectionProps) {
  return (
    <div className="md:col-span-2">
      <label
        className="block text-sm font-medium mb-2"
        style={{ color: "var(--text-primary)" }}
      >
        Instruções Personalizadas (Opcional)
      </label>
      <textarea
        value={formData.customInstructions}
        onChange={(e) => onFormChange("customInstructions", e.target.value)}
        rows={2}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition bg-(--input-bg)"
        style={{
          borderColor: "var(--border-color)",
          color: "var(--text-primary)",
        }}
        placeholder="Ex: Foco em aprendizagem baseada em projetos, usar exemplos do cotidiano..."
      />
    </div>
  );
}
