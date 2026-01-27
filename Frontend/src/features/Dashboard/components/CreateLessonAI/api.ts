/**
 * Funções de API do componente CreateLessonAI
 */

import { generateLesson as apiGenerateLesson } from "../../../../lib/api";
import {
  validateAPIResponse,
  mapErrorToUserMessage,
  transformN8NResponse,
} from "./utils";
import type { FormData, GeneratedLesson } from "./types";

/**
 * Gera um plano de aula chamando a API
 */
export async function generateLesson(
  formData: FormData,
  onLoadingMessage: (msg: string) => void,
): Promise<GeneratedLesson> {
  try {
    onLoadingMessage("Enviando dados para a IA...");

    const payload = {
      title: formData.title || `Aula sobre ${formData.topic}`,
      subject: formData.subject,
      grade: formData.grade,
      topic: formData.topic,
      objectives: formData.objectives || undefined,
      lessonType: formData.lessonType,
      duration: formData.duration,
      difficulty: formData.difficulty,
      studentsCount: formData.studentsCount,
      includeActivities: formData.includeActivities,
      includeMaterials: formData.includeMaterials,
      includeAssessment: formData.includeAssessment,
      customInstructions: formData.customInstructions || undefined,
    };

    console.log("📤 Enviando requisição:", payload);

    const result = await apiGenerateLesson(payload);

    console.log("✅ Resposta recebida:", result);

    validateAPIResponse(result);

    const lessonData = transformN8NResponse(result.data, formData);
    return lessonData;
  } catch (err: any) {
    console.error("❌ Erro ao gerar aula:", err);
    const errorMessage = mapErrorToUserMessage(err);
    throw new Error(errorMessage);
  }
}
