import type { LucideIcon } from "lucide-react";

export type Step = "form" | "preview";
export type EvaluationType =
  | "monthly_exam"
  | "bimonthly_exam"
  | "mock_exam"
  | "final_project"
  | "practical_activity"
  | "quiz";

export interface UserData {
  id: string;
  email: string;
  is_active: boolean;
  full_name?: string;
  institution?: string;
  city?: string;
  created_at?: string;
}

export interface FormData {
  title: string;
  subject: string;
  class: string;
  type: EvaluationType;
  weight: string;
  dueDate: string;
  professorName: string;
  schoolName: string;
  additionalInfo?: string;
  pdfText?: string;
  numberOfQuestions?: string;
  difficulty?: "easy" | "medium" | "hard";
  customPrompt?: string;
  objetivas?: number;
  dissertativas?: number;
}

export interface EvaluationType_Option {
  id: EvaluationType;
  label: string;
  icon: LucideIcon;
}

export interface GeneratedContent {
  orientacoes_professor: string[];
  estrutura_avaliacao: {
    questoes_objetivas: {
      valor_cada: number;
      exemplos: Array<{
        numero: string;
        enunciado: string;
        alternativas: string[];
      }>;
    };
    questoes_dissertativas: {
      exemplos: Array<{
        numero: string;
        enunciado: string;
        valor: number;
      }>;
    };
  };
  habilidades_bncc: Array<{
    codigo: string;
  }>;
}

export interface ModalContextType {
  isDark: boolean;
  step: Step;
  setStep: (step: Step) => void;
  formData: FormData;
  setFormData: (data: FormData | ((prev: FormData) => FormData)) => void;
  generatedContent: GeneratedContent | null;
  userData: UserData | null;
  classes: any[];
  isGenerating: boolean;
  error: string;
}
