export type EvaluationType =
  | "monthly_exam"
  | "bimonthly_exam"
  | "mock_exam"
  | "final_project"
  | "practical_activity"
  | "quiz";

export type Step = "form" | "preview";

export interface EvaluationFormData {
  title: string;
  subject: string;
  class: string;
  type: EvaluationType;
  weight: string;
  dueDate: string;
  professorName: string;
  schoolName: string;
}

export interface EvaluationQuestion {
  numero: string;
  enunciado: string;
  alternativas?: string[];
  valor?: number;
}

export interface EvaluationContent {
  orientacoes_professor: string[];
  estrutura_avaliacao: {
    questoes_objetivas: {
      valor_cada: number;
      exemplos: EvaluationQuestion[];
    };
    questoes_dissertativas: {
      exemplos: EvaluationQuestion[];
    };
  };
  habilidades_bncc: Array<{
    codigo: string;
  }>;
}
