/**
 * Funções de API do componente CreateLessonAI
 */

import { LESSON_API_URL } from "./constants";
import {
  validateAPIResponse,
  mapErrorToUserMessage,
  transformN8NResponse,
} from "./utils";
import { FormData, GeneratedLesson } from "./types";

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

    const response = await fetch(LESSON_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response
        .json()
        .catch(() => ({ detail: "Erro desconhecido" }));
      throw new Error(errorData.detail || `Erro HTTP ${response.status}`);
    }

    onLoadingMessage("Processando resposta da IA...");
    const result = await response.json();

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
