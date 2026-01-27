/**
 * Arquivo de exportação central para o módulo CreateLessonAI
 * Facilita importações em toda a aplicação
 */

// Main component
export { CreateLessonAI as default, CreateLessonAI } from "./index";

// Types & Interfaces
export type {
  FormData,
  GeneratedLesson,
  LessonPlanSection,
  Activity,
  Assessment,
  Differentiation,
  BNCCInfo,
  CreateLessonAIProps,
  Dificuldade,
  Duracao,
  TipoAula,
  LessonStep,
  LessonOption,
} from "./types";

// Hooks
export { useLessonForm } from "./hooks/useLessonForm";

// Utils
export {
  validateFormData,
  mapErrorToUserMessage,
  validateAPIResponse,
  sanitizeFileName,
  extractObjectives,
  buildLessonPlan,
  extractActivities,
  extractMaterials,
  extractAssessment,
  extractBNCCInfo,
  transformN8NResponse,
} from "./utils";

// API
export { generateLesson } from "./api";

// Constants
export {
  LESSON_TYPE_OPTIONS,
  DIFFICULTY_OPTIONS,
  DURATION_OPTIONS,
  DIFFICULTY_MAP,
  LESSON_TYPE_MAP,
  MESSAGES,
} from "./constants";
