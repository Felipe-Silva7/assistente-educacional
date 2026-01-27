/**
 * Tipos e interfaces do componente CreateLessonAI
 */

export type TipoAula =
  | "expositiva"
  | "discussao"
  | "pratica"
  | "projeto"
  | "hibrida";
export type Dificuldade = "basica" | "intermediaria" | "avancada";
export type Duracao = "45" | "60" | "90" | "120";
export type LessonStep = "form" | "loading" | "result" | "error";

export interface CreateLessonAIProps {
  isOpen: boolean;
  onClose: () => void;
  onLessonGenerated?: (lesson: GeneratedLesson) => void;
  initialData?: {
    topic?: string;
    subject?: string;
    grade?: string;
  };
  classes?: string[];
  subjects?: string[];
}

export interface FormData {
  title: string;
  subject: string;
  grade: string;
  topic: string;
  objectives: string;
  lessonType: TipoAula;
  duration: Duracao;
  difficulty: Dificuldade;
  studentsCount: number;
  includeActivities: boolean;
  includeMaterials: boolean;
  includeAssessment: boolean;
  customInstructions: string;
}

export interface LessonOption {
  value: string;
  label: string;
  icon?: any;
}

export interface GeneratedLesson {
  id: string;
  title: string;
  subject: string;
  grade: string;
  topic: string;
  objectives: string[];
  duration: number;
  studentsCount: number;
  difficulty: Dificuldade;
  difficultyLabel: string;
  lessonType: TipoAula;
  lessonTypeLabel: string;
  lessonPlan: Record<string, LessonPlanSection>;
  activities: Activity[];
  materials: string[];
  assessment: Assessment;
  differentiation: Differentiation;
  techResources: string[];
  keywords: string[];
  createdAt: string;
  aiGenerated: boolean;
  estimatedPreparationTime: string;
  bnccInfo: BNCCInfo;
  rawN8NData: any;
}

export interface LessonPlanSection {
  title: string;
  description: string;
  activities: string[];
}

export interface Activity {
  title: string;
  description: string;
  duration: number;
  type: "conceptual" | "practice" | "analysis" | "collaborative";
}

export interface Assessment {
  formative: string[];
  summative: string[];
}

export interface Differentiation {
  forStruggling: string[];
  forAdvanced: string[];
}

export interface BNCCInfo {
  competencias: string[];
  habilidades: string[];
  objetosConhecimento: string[];
}
