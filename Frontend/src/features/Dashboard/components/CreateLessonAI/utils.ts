/**
 * Funções utilitárias do componente CreateLessonAI
 */

import {
  DIFFICULTY_MAP,
  LESSON_TYPE_MAP,
  FALLBACK_OBJECTIVES,
  FALLBACK_ACTIVITIES,
  FALLBACK_MATERIALS,
} from "./constants";
import type { FormData, GeneratedLesson, BNCCInfo } from "./types";

/**
 * Valida os campos obrigatórios do formulário
 */
export function validateFormData(formData: FormData): string | null {
  if (!formData.subject?.trim()) {
    return "Por favor, selecione uma matéria!";
  }
  if (!formData.grade?.trim()) {
    return "Por favor, selecione uma série/turma!";
  }
  if (!formData.topic?.trim()) {
    return "Por favor, informe o tópico principal!";
  }
  return null;
}

/**
 * Mapeia erros técnicos para mensagens amigáveis
 */
export function mapErrorToUserMessage(error: Error): string {
  const message = error.message;

  if (message.includes("Failed to fetch")) {
    return "Não foi possível conectar ao servidor. Verifique se a API está rodando na porta 8000.";
  }

  if (message.includes("Timeout")) {
    return "A requisição demorou muito. Tente novamente.";
  }

  if (message.includes("detail")) {
    return message;
  }

  return "Erro desconhecido ao gerar aula";
}

/**
 * Valida resposta da API
 */
export function validateAPIResponse(response: any): void {
  if (!response.success) {
    throw new Error(response.error || "Erro ao gerar plano de aula");
  }

  if (!response.data) {
    throw new Error("Erro ao gerar plano de aula");
  }
}

/**
 * Sanitiza string para ser usada em nome de arquivo
 */
export function sanitizeFileName(filename: string): string {
  return filename
    .replace(/[^a-z0-9]/gi, "_")
    .toLowerCase()
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
}

/**
 * Extrai objetivos dos dados da API
 */
export function extractObjectives(n8nData: any, formData: FormData): string[] {
  const planoAula = n8nData.plano_aula || {};
  let objectives: string[] = [];

  // Tentar obter objetivos específicos primeiro
  if (
    planoAula.objetivos_especificos &&
    Array.isArray(planoAula.objetivos_especificos)
  ) {
    objectives = planoAula.objetivos_especificos
      .map((obj: string) => obj.replace(/^- /, ""))
      .slice(0, 4);
  }

  // Se não tiver, usar objetivo geral
  if (objectives.length === 0 && planoAula.objetivo_geral) {
    objectives = [planoAula.objetivo_geral];
  }

  // Se ainda não tiver, usar do formulário
  if (objectives.length === 0 && formData.objectives) {
    objectives = formData.objectives
      .split("\n")
      .filter((o: string) => o.trim());
  }

  // Garantir que temos pelo menos alguns objetivos
  if (objectives.length === 0) {
    objectives = FALLBACK_OBJECTIVES;
  }

  return objectives;
}

/**
 * Constrói o plano de aula
 */
export function buildLessonPlan(
  n8nData: any,
  formData: FormData,
): Record<string, any> {
  const planoAula = n8nData.plano_aula || {};
  const lessonPlan: any = {};

  // Introdução
  if (planoAula.desenvolvimento_aula?.aula_1?.[0]) {
    const intro = planoAula.desenvolvimento_aula.aula_1[0];
    lessonPlan.introduction = {
      title: "Introdução (10-15 minutos)",
      description:
        intro.descricao ||
        intro.momento ||
        "Apresentação do tema e ativação de conhecimentos prévios.",
      activities: [
        intro.momento || "Introdução ao tema",
        "Apresentação dos objetivos da aula",
        "Discussão inicial sobre o tema",
      ],
    };
  } else {
    lessonPlan.introduction = {
      title: "Introdução (10-15 minutos)",
      description: "Apresentação do tema e ativação de conhecimentos prévios.",
      activities: [
        "Levantamento de conhecimento prévio",
        "Contextualização do tema",
        "Apresentação dos objetivos",
      ],
    };
  }

  // Desenvolvimento
  const desenvolvimentoAtividades: string[] = [];
  if (planoAula.desenvolvimento_aula?.aula_1?.[1]) {
    desenvolvimentoAtividades.push(
      planoAula.desenvolvimento_aula.aula_1[1].descricao ||
        planoAula.desenvolvimento_aula.aula_1[1].momento,
    );
  }

  if (
    planoAula.conteudos_programaticos &&
    Array.isArray(planoAula.conteudos_programaticos)
  ) {
    const conteudos = planoAula.conteudos_programaticos.slice(0, 2);
    conteudos.forEach((conteudo: string) => {
      desenvolvimentoAtividades.push(conteudo.replace(/^- /, ""));
    });
  }

  lessonPlan.development = {
    title: `Desenvolvimento (${formData.duration === "60" ? "25" : "35"} minutos)`,
    description:
      "Exposição dos conceitos principais com exemplos práticos e atividades interativas.",
    activities:
      desenvolvimentoAtividades.length > 0
        ? desenvolvimentoAtividades
        : FALLBACK_ACTIVITIES,
  };

  // Prática
  const praticaAtividades: string[] = [];
  if (planoAula.desenvolvimento_aula?.aula_2?.[1]) {
    praticaAtividades.push(
      planoAula.desenvolvimento_aula.aula_2[1].descricao ||
        planoAula.desenvolvimento_aula.aula_2[1].momento,
    );
  }

  if (planoAula.atividade_proposta) {
    praticaAtividades.push(planoAula.atividade_proposta);
  }

  lessonPlan.practice = {
    title: "Prática (15-20 minutos)",
    description:
      "Aplicação dos conceitos aprendidos em atividades práticas e exercícios.",
    activities:
      praticaAtividades.length > 0
        ? praticaAtividades
        : [
            "Exercícios individuais",
            "Trabalho em duplas",
            "Resolução de problemas",
            "Aplicação em contexto real",
          ],
  };

  // Conclusão
  lessonPlan.conclusion = {
    title: "Conclusão (5-10 minutos)",
    description:
      "Síntese dos pontos principais, verificação da aprendizagem e feedback.",
    activities: [
      "Revisão dos conceitos aprendidos",
      "Avaliação formativa rápida",
      "Próximos passos e tarefa para casa",
    ],
  };

  return lessonPlan;
}

/**
 * Extrai atividades detalhadas
 */
export function extractActivities(n8nData: any): any[] {
  const planoAula = n8nData.plano_aula || {};
  const activities: any[] = [];

  if (planoAula.desenvolvimento_aula?.aula_1) {
    planoAula.desenvolvimento_aula.aula_1.forEach(
      (item: any, index: number) => {
        activities.push({
          title: item.momento || `Atividade ${index + 1}`,
          description: item.descricao || "Descrição da atividade",
          duration: 15,
          type: "conceptual",
        });
      },
    );
  }

  if (planoAula.desenvolvimento_aula?.aula_2) {
    planoAula.desenvolvimento_aula.aula_2.forEach(
      (item: any, index: number) => {
        activities.push({
          title: item.momento || `Atividade ${index + 3}`,
          description: item.descricao || "Descrição da atividade",
          duration: 20,
          type: "practice",
        });
      },
    );
  }

  if (activities.length === 0) {
    activities.push(
      {
        title: "Análise de Textos",
        description: "Identificação de conceitos em exemplos",
        duration: 15,
        type: "analysis",
      },
      {
        title: "Exercícios Práticos",
        description: "Aplicação dos conceitos aprendidos",
        duration: 20,
        type: "practice",
      },
      {
        title: "Discussão em Grupo",
        description: "Debate e reflexão sobre o tema",
        duration: 25,
        type: "collaborative",
      },
    );
  }

  return activities;
}

/**
 * Extrai materiais necessários
 */
export function extractMaterials(n8nData: any): string[] {
  const planoAula = n8nData.plano_aula || {};
  const materials: string[] = [];

  if (
    planoAula.recursos_didaticos &&
    Array.isArray(planoAula.recursos_didaticos)
  ) {
    planoAula.recursos_didaticos.forEach((recurso: string) => {
      if (typeof recurso === "string") {
        materials.push(recurso.replace(/^- /, ""));
      }
    });
  }

  return materials.length > 0 ? materials : FALLBACK_MATERIALS;
}

/**
 * Extrai informações de avaliação
 */
export function extractAssessment(n8nData: any): any {
  const planoAula = n8nData.plano_aula || {};
  const assessment = {
    formative: ["Observação da participação", "Feedback durante as atividades"],
    summative: ["Tarefa prática", "Questionário de verificação"],
  };

  if (planoAula.avaliacao) {
    if (
      planoAula.avaliacao.formativa &&
      Array.isArray(planoAula.avaliacao.formativa)
    ) {
      assessment.formative = planoAula.avaliacao.formativa
        .map((item: string) => item.replace(/^- /, ""))
        .slice(0, 3);
    }

    if (
      planoAula.avaliacao.somativa &&
      Array.isArray(planoAula.avaliacao.somativa)
    ) {
      assessment.summative = planoAula.avaliacao.somativa
        .map((item: string) => item.replace(/^- /, ""))
        .slice(0, 2);
    }
  }

  return assessment;
}

/**
 * Extrai informações BNCC
 */
export function extractBNCCInfo(n8nData: any): any {
  const planoAula = n8nData.plano_aula || {};
  const bnccInfo: BNCCInfo = {
    competencias: [],
    habilidades: [],
    objetosConhecimento: [],
  };

  if (planoAula.habilidades_bncc && Array.isArray(planoAula.habilidades_bncc)) {
    planoAula.habilidades_bncc.forEach((habilidade: any) => {
      if (habilidade.descricao) {
        bnccInfo.habilidades.push(habilidade.descricao);
      }
    });
  }

  return bnccInfo;
}

/**
 * Transforma resposta da API N8N para o formato interno
 */
export function transformN8NResponse(
  n8nData: any,
  formData: FormData,
): GeneratedLesson {
  console.log("📊 Dados recebidos da API:", n8nData);

  const planoAula = n8nData.plano_aula || {};
  const identificacao = planoAula.identificacao || {};

  const disciplina = identificacao.disciplina || formData.subject;
  const serie = identificacao.serie || formData.grade;
  const tema = identificacao.tema || formData.topic;

  return {
    id: Date.now().toString(),
    title: formData.title || tema || `Aula sobre ${formData.topic}`,
    subject: disciplina || formData.subject,
    grade: serie || formData.grade,
    topic: tema || formData.topic,
    objectives: extractObjectives(n8nData, formData),
    duration: parseInt(formData.duration),
    studentsCount: formData.studentsCount || 0,
    difficulty: formData.difficulty,
    difficultyLabel: DIFFICULTY_MAP[formData.difficulty],
    lessonType: formData.lessonType,
    lessonTypeLabel: LESSON_TYPE_MAP[formData.lessonType],
    lessonPlan: buildLessonPlan(n8nData, formData),
    activities: extractActivities(n8nData),
    materials: extractMaterials(n8nData),
    assessment: extractAssessment(n8nData),
    differentiation: {
      forStruggling: [
        "Explicação adicional",
        "Exemplos mais simples",
        "Acompanhamento individual",
      ],
      forAdvanced: [
        "Problemas desafiadores",
        "Pesquisa complementar",
        "Aprofundamento teórico",
      ],
    },
    techResources: [
      "Apresentação em PowerPoint/Google Slides",
      "Vídeos educativos relevantes",
      "Ferramentas de quiz online (Kahoot, Quizizz)",
    ],
    keywords: [disciplina, tema, formData.grade].filter(Boolean),
    createdAt: new Date().toISOString(),
    aiGenerated: true,
    estimatedPreparationTime: "30-45 minutos",
    bnccInfo: extractBNCCInfo(n8nData),
    rawN8NData: n8nData,
  };
}
