export { CreateLessonAI as default, CreateLessonAI } from "./index";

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

export { useLessonForm } from "./hooks/useLessonForm";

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

export { generateLesson } from "./api";

export {
  LESSON_TYPE_OPTIONS,
  DIFFICULTY_OPTIONS,
  DURATION_OPTIONS,
  DIFFICULTY_MAP,
  LESSON_TYPE_MAP,
  MESSAGES,
} from "./constants";
