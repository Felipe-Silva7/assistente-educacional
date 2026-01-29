// ===== TIPOS E INTERFACES =====

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  metadata?: {
    apiCalls?: string[];
    pdfAnalyzed?: boolean;
    suggestions?: string[];
  };
}

export interface DashboardData {
  totalAlunos?: number;
  turmasAtivas?: number;
  atividadesCriadas?: number;
  taxaConclusao?: number;
  alunosRisco?: number;
  atividadesAtrasadas?: Array<{
    nome: string;
    turma: string;
    conclusao: string;
  }>;
  stats?: {
    students: number;
    classes: number;
    activities: number;
    completion_rate: number;
    total_enrollments: number;
    total_submissions: number;
    expected_submissions: number;
  };
  recent_activities?: Array<any>;
  top_classes?: Array<any>;
  at_risk_students?: any[];
  classes?: any[];
}

export interface GeminiContext {
  dashboardData?: any;
  alunosRisco?: any[];
  turmasData?: any[];
  atividadesData?: any[];
  pdfContent?: string;
  conversationHistory?: Array<{ role: string; content: string }>;
}

export interface SIGAAssistantProps {
  onClose: () => void;
  apiBaseUrl?: string;
  apiToken?: string | null;
  geminiApiKey: string;
}

export interface ChatMessage {
  message: string;
  userId: string;
  userToken: string;
  sessionId: string;
  userAgent: string;
  queryType: string;
}

export interface N8NResponse {
  response: string;
  message?: string;
}

export type QueryType =
  | "geral"
  | "alunos_com_dificuldade"
  | "criar_atividade"
  | "criar_plano_aula"
  | "analise_desempenho"
  | "analisar_pdf";
