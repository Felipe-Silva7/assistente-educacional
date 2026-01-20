import React, { useState } from "react";
import {
  Sparkles,
  BookOpen,
  Clock,
  Target,
  Users,
  Download,
  Copy,
  RefreshCw,
  X,
  Save,
  CheckCircle,
  FileText,
  Brain,
  Lightbulb,
  Wand2,
  AlertCircle,
} from "lucide-react";

interface CreateLessonAIProps {
  onClose?: () => void;
  onSave?: (lesson: any) => void;
}

type LessonType =
  | "expository"
  | "discussion"
  | "practical"
  | "project"
  | "hybrid";
type Difficulty = "basic" | "intermediate" | "advanced";
type Duration = "45" | "60" | "90" | "120";

export default function CreateLessonAI({
  onClose,
  onSave,
}: CreateLessonAIProps) {
  const [step, setStep] = useState<"form" | "loading" | "result" | "error">(
    "form",
  );
  const [generatedLesson, setGeneratedLesson] = useState<any>(null);
  const [error, setError] = useState<string>("");
  const [loadingMessage, setLoadingMessage] = useState(
    "Preparando requisição...",
  );

  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    grade: "9º Ano",
    topic: "",
    objectives: "",
    lessonType: "hybrid" as LessonType,
    duration: "60" as Duration,
    difficulty: "intermediate" as Difficulty,
    studentsCount: 30,
    includeActivities: true,
    includeMaterials: true,
    includeAssessment: true,
    customInstructions: "",
  });

  const gradeOptions = [
    "6º Ano",
    "7º Ano",
    "8º Ano",
    "9º Ano",
    "1º EM",
    "2º EM",
    "3º EM",
  ];
  const subjectOptions = [
    "Matemática",
    "Português",
    "Ciências",
    "História",
    "Geografia",
    "Física",
    "Química",
    "Biologia",
    "Inglês",
    "Artes",
    "Educação Física",
  ];
  const lessonTypeOptions = [
    { value: "expository", label: "Expositiva", icon: FileText },
    { value: "discussion", label: "Discussão", icon: Users },
    { value: "practical", label: "Prática", icon: Wand2 },
    { value: "project", label: "Projeto", icon: Lightbulb },
    { value: "hybrid", label: "Híbrida", icon: Sparkles },
  ];

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleGenerateLesson = async () => {
    setStep("loading");
    setError("");
    setLoadingMessage("Enviando dados para a IA...");

    try {
      // Preparar payload para a API FastAPI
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

      // Chamar API FastAPI
      const response = await fetch("http://localhost:8000/generate-lesson", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      console.log("📨 Status da resposta:", response.status);

      if (!response.ok) {
        const errorData = await response
          .json()
          .catch(() => ({ detail: "Erro desconhecido" }));
        throw new Error(errorData.detail || `Erro HTTP ${response.status}`);
      }

      setLoadingMessage("Processando resposta da IA...");
      const result = await response.json();

      console.log("✅ Resposta recebida:", result);

      if (!result.success) {
        throw new Error(result.error || "Erro ao gerar plano de aula");
      }

      // Transformar dados do N8N para o formato esperado pelo componente
      const lessonData = transformN8NResponse(result.data, formData);

      setGeneratedLesson(lessonData);
      setStep("result");
    } catch (err: any) {
      console.error("❌ Erro ao gerar aula:", err);

      let errorMessage = "Erro desconhecido ao gerar aula";

      if (err.message.includes("Failed to fetch")) {
        errorMessage =
          "Não foi possível conectar ao servidor. Verifique se a API está rodando na porta 8000.";
      } else if (err.message.includes("Timeout")) {
        errorMessage = "A requisição demorou muito. Tente novamente.";
      } else {
        errorMessage = err.message;
      }

      setError(errorMessage);
      setStep("error");
    }
  };

  const transformN8NResponse = (n8nData: any, formData: any) => {
    console.log("📊 Dados recebidos da API:", n8nData);

    // Acessar o objeto plano_aula
    const planoAula = n8nData.plano_aula || {};
    const identificacao = planoAula.identificacao || {};

    // Extrair informações da identificação
    const disciplina = identificacao.disciplina || formData.subject;
    const serie = identificacao.serie || formData.grade;
    const tema = identificacao.tema || formData.topic;

    // Processar objetivos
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

    // Se não tiver objetivos específicos, usar o objetivo geral
    if (objectives.length === 0 && planoAula.objetivo_geral) {
      objectives = [planoAula.objetivo_geral];
    }

    // Se ainda não tiver objetivos, usar os do formulário
    if (objectives.length === 0 && formData.objectives) {
      objectives = formData.objectives
        .split("\n")
        .filter((o: string) => o.trim());
    }

    // Garantir que temos pelo menos alguns objetivos
    if (objectives.length === 0) {
      objectives = [
        "Identificar e compreender os conceitos apresentados",
        "Aplicar o conhecimento em situações práticas",
        "Desenvolver habilidades de análise e síntese",
      ];
    }

    // Montar lessonPlan baseado no desenvolvimento_aula
    const lessonPlan: any = {};

    // Introdução
    if (planoAula.desenvolvimento_aula?.aula_1?.[0]) {
      const intro = planoAula.desenvolvimento_aula.aula_1[0];
      lessonPlan.introduction = {
        title: `Introdução (10-15 minutos)`,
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
        description:
          "Apresentação do tema e ativação de conhecimentos prévios.",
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

    // Adicionar conteúdos programáticos como atividades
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
          : [
              "Explicação teórica dos conceitos",
              "Exemplos práticos",
              "Análise de casos",
              "Discussão em grupo",
            ],
    };

    // Prática
    const praticaAtividades: string[] = [];
    if (planoAula.desenvolvimento_aula?.aula_2?.[1]) {
      praticaAtividades.push(
        planoAula.desenvolvimento_aula.aula_2[1].descricao ||
          planoAula.desenvolvimento_aula.aula_2[1].momento,
      );
    }

    // Adicionar atividade proposta se existir
    if (planoAula.atividade_proposta) {
      praticaAtividades.push(planoAula.atividade_proposta);
    }

    lessonPlan.practice = {
      title: `Prática (15-20 minutos)`,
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
      title: `Conclusão (5-10 minutos)`,
      description:
        "Síntese dos pontos principais, verificação da aprendizagem e feedback.",
      activities: [
        "Revisão dos conceitos aprendidos",
        "Avaliação formativa rápida",
        "Próximos passos e tarefa para casa",
      ],
    };

    // Montar atividades detalhadas
    const activities: any[] = [];

    // Adicionar atividades do desenvolvimento_aula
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

    // Se não tiver atividades, adicionar algumas padrão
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

    // Materiais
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

    if (materials.length === 0) {
      materials.push(
        "Projetor e computador",
        "Material didático impresso",
        "Quadro branco e marcadores",
        "Recursos multimídia relacionados ao tema",
      );
    }

    // Avaliação
    const assessment = {
      formative: [
        "Observação da participação",
        "Feedback durante as atividades",
      ],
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

    // Habilidades BNCC
    const bnccInfo: {
      competencias: string[];
      habilidades: string[];
      objetosConhecimento: string[];
    } = {
      competencias: [],
      habilidades: [],
      objetosConhecimento: [],
    };

    if (
      planoAula.habilidades_bncc &&
      Array.isArray(planoAula.habilidades_bncc)
    ) {
      planoAula.habilidades_bncc.forEach((habilidade: any) => {
        if (habilidade.descricao) {
          bnccInfo.habilidades.push(habilidade.descricao);
        }
      });
    }

    // Recursos tecnológicos
    const techResources = [
      "Apresentação em PowerPoint/Google Slides",
      "Vídeos educativos relevantes",
      "Ferramentas de quiz online (Kahoot, Quizizz)",
    ];

    // Retornar objeto formatado
    return {
      id: Date.now().toString(),
      title: formData.title || tema || `Aula sobre ${formData.topic}`,
      subject: disciplina || formData.subject,
      grade: serie || formData.grade,
      topic: tema || formData.topic,
      objectives,
      duration: parseInt(formData.duration),
      difficulty: formData.difficulty,
      lessonType: formData.lessonType,
      lessonPlan,
      activities,
      materials,
      assessment,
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
      techResources,
      keywords: [disciplina, tema, formData.grade].filter(Boolean),
      createdAt: new Date().toISOString(),
      aiGenerated: true,
      estimatedPreparationTime: "30-45 minutos",
      bnccInfo,
      rawN8NData: n8nData, // Manter dados originais para debug
    };
  };

  const handleSaveLesson = () => {
    if (generatedLesson && onSave) {
      onSave(generatedLesson);
    }
    alert("Aula salva com sucesso!");
  };

  const handleCopyLesson = () => {
    const lessonText = `
AULA: ${generatedLesson.title}
MATÉRIA: ${generatedLesson.subject}
SÉRIE: ${generatedLesson.grade}
DURAÇÃO: ${generatedLesson.duration} minutos

OBJETIVOS:
${generatedLesson.objectives.map((obj: string, i: number) => `${i + 1}. ${obj}`).join("\n")}

PLANO DE AULA:
${Object.values(generatedLesson.lessonPlan)
  .map(
    (section: any) => `
${section.title}
${section.description}
Atividades: ${section.activities.join(", ")}
`,
  )
  .join("\n")}

ATIVIDADES:
${generatedLesson.activities.map((act: any) => `• ${act.title}: ${act.description} (${act.duration} minutos)`).join("\n")}

MATERIAIS:
${generatedLesson.materials.map((mat: string) => `• ${mat}`).join("\n")}

${
  generatedLesson.bnccInfo && generatedLesson.bnccInfo.habilidades.length > 0
    ? `
HABILIDADES BNCC:
${generatedLesson.bnccInfo.habilidades.map((hab: string) => `• ${hab}`).join("\n")}
`
    : ""
}
    `.trim();

    navigator.clipboard.writeText(lessonText);
    alert("Conteúdo da aula copiado para a área de transferência!");
  };

  const handleDownloadLesson = () => {
    const lessonData = {
      ...generatedLesson,
      exportDate: new Date().toISOString(),
      format: "EduAI Lesson Plan",
      version: "2.1",
    };

    const blob = new Blob([JSON.stringify(lessonData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aula-${generatedLesson.topic?.replace(/\s+/g, "-") || "gerada"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRegenerate = () => {
    setStep("form");
    setGeneratedLesson(null);
    setError("");
  };

  const handleRetry = () => {
    handleGenerateLesson();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div
          className="p-6 border-b flex items-center justify-between"
          style={{ borderColor: "#e0e0e0" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "#e8f0fe" }}
            >
              <Brain className="w-6 h-6" style={{ color: "#1967d2" }} />
            </div>
            <div>
              <h2 className="text-2xl font-bold" style={{ color: "#202124" }}>
                Criar Aula com IA
              </h2>
              <p className="text-sm" style={{ color: "#5f6368" }}>
                Gere planos de aula personalizados em minutos
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-5 h-5" style={{ color: "#5f6368" }} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          {step === "form" && (
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Título e Matéria */}
                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#202124" }}
                  >
                    Título da Aula *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: "#dadce0", color: "#202124" }}
                    placeholder="Ex: Introdução às Frações"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#202124" }}
                  >
                    Matéria *
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: "#dadce0", color: "#202124" }}
                  >
                    <option value="">Selecione uma matéria</option>
                    {subjectOptions.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Série e Duração */}
                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#202124" }}
                  >
                    Série/Turma *
                  </label>
                  <select
                    value={formData.grade}
                    onChange={(e) => handleChange("grade", e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: "#dadce0", color: "#202124" }}
                  >
                    {gradeOptions.map((grade) => (
                      <option key={grade} value={grade}>
                        {grade}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#202124" }}
                  >
                    Duração *
                  </label>
                  <select
                    value={formData.duration}
                    onChange={(e) => handleChange("duration", e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: "#dadce0", color: "#202124" }}
                  >
                    <option value="45">45 minutos</option>
                    <option value="60">60 minutos</option>
                    <option value="90">90 minutos</option>
                    <option value="120">120 minutos</option>
                  </select>
                </div>

                {/* Tópico */}
                <div className="md:col-span-2">
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#202124" }}
                  >
                    Tópico Principal *
                  </label>
                  <input
                    type="text"
                    value={formData.topic}
                    onChange={(e) => handleChange("topic", e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: "#dadce0", color: "#202124" }}
                    placeholder="Ex: Frações equivalentes, Equações de 1º grau..."
                  />
                </div>

                {/* Objetivos */}
                <div className="md:col-span-2">
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#202124" }}
                  >
                    Objetivos de Aprendizado
                  </label>
                  <textarea
                    value={formData.objectives}
                    onChange={(e) => handleChange("objectives", e.target.value)}
                    rows={3}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: "#dadce0", color: "#202124" }}
                    placeholder="Descreva o que os alunos devem aprender nesta aula..."
                  />
                </div>

                {/* Tipo de Aula */}
                <div className="md:col-span-2">
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#202124" }}
                  >
                    Tipo de Aula *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {lessonTypeOptions.map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() => handleChange("lessonType", type.value)}
                          className={`p-4 rounded-xl border-2 transition flex flex-col items-center gap-2 ${
                            formData.lessonType === type.value
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <Icon
                            className="w-5 h-5"
                            style={{
                              color:
                                formData.lessonType === type.value
                                  ? "#1967d2"
                                  : "#5f6368",
                            }}
                          />
                          <span
                            className="text-sm font-medium"
                            style={{
                              color:
                                formData.lessonType === type.value
                                  ? "#1967d2"
                                  : "#202124",
                            }}
                          >
                            {type.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Configurações Adicionais */}
                <div className="md:col-span-2">
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#202124" }}
                  >
                    Configurações Adicionais
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <label
                      className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition"
                      style={{ borderColor: "#e0e0e0" }}
                    >
                      <input
                        type="checkbox"
                        checked={formData.includeActivities}
                        onChange={(e) =>
                          handleChange("includeActivities", e.target.checked)
                        }
                        className="w-4 h-4 rounded"
                      />
                      <div>
                        <p
                          className="font-medium text-sm"
                          style={{ color: "#202124" }}
                        >
                          Incluir Atividades
                        </p>
                        <p className="text-xs" style={{ color: "#5f6368" }}>
                          Exercícios e dinâmicas
                        </p>
                      </div>
                    </label>

                    <label
                      className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition"
                      style={{ borderColor: "#e0e0e0" }}
                    >
                      <input
                        type="checkbox"
                        checked={formData.includeMaterials}
                        onChange={(e) =>
                          handleChange("includeMaterials", e.target.checked)
                        }
                        className="w-4 h-4 rounded"
                      />
                      <div>
                        <p
                          className="font-medium text-sm"
                          style={{ color: "#202124" }}
                        >
                          Lista de Materiais
                        </p>
                        <p className="text-xs" style={{ color: "#5f6368" }}>
                          Recursos necessários
                        </p>
                      </div>
                    </label>

                    <label
                      className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition"
                      style={{ borderColor: "#e0e0e0" }}
                    >
                      <input
                        type="checkbox"
                        checked={formData.includeAssessment}
                        onChange={(e) =>
                          handleChange("includeAssessment", e.target.checked)
                        }
                        className="w-4 h-4 rounded"
                      />
                      <div>
                        <p
                          className="font-medium text-sm"
                          style={{ color: "#202124" }}
                        >
                          Avaliação
                        </p>
                        <p className="text-xs" style={{ color: "#5f6368" }}>
                          Critérios de avaliação
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Instruções Personalizadas */}
                <div className="md:col-span-2">
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "#202124" }}
                  >
                    Instruções Personalizadas (Opcional)
                  </label>
                  <textarea
                    value={formData.customInstructions}
                    onChange={(e) =>
                      handleChange("customInstructions", e.target.value)
                    }
                    rows={2}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: "#dadce0", color: "#202124" }}
                    placeholder="Ex: Foco em aprendizagem baseada em projetos, usar exemplos do cotidiano..."
                  />
                </div>
              </div>

              {/* Botão Gerar */}
              <div className="flex justify-end">
                <button
                  onClick={handleGenerateLesson}
                  disabled={!formData.subject || !formData.topic}
                  className="flex items-center gap-3 px-6 py-3 rounded-xl text-white font-medium transition hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: "#1967d2" }}
                >
                  <Sparkles className="w-5 h-5" />
                  Gerar Plano de Aula com IA
                </button>
              </div>
            </div>
          )}

          {step === "loading" && (
            <div className="p-12 text-center">
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6"
                style={{ backgroundColor: "#e8f0fe" }}
              >
                <Brain
                  className="w-8 h-8 animate-pulse"
                  style={{ color: "#1967d2" }}
                />
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: "#202124" }}
              >
                Gerando sua aula...
              </h3>
              <p className="text-sm mb-6" style={{ color: "#5f6368" }}>
                {loadingMessage}
              </p>
              <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden mx-auto">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: "100%",
                    background:
                      "linear-gradient(90deg, #1967d2 0%, #4a8aff 50%, #1967d2 100%)",
                    backgroundSize: "200% 100%",
                    animation: "loading 2s ease-in-out infinite",
                  }}
                ></div>
              </div>
              <style>
                {`
                  @keyframes loading {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
                  }
                `}
              </style>
              <p className="text-xs mt-4" style={{ color: "#9aa0a6" }}>
                Isso pode levar de 10 a 60 segundos...
              </p>
            </div>
          )}

          {step === "error" && (
            <div className="p-12 text-center">
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6"
                style={{ backgroundColor: "#fce8e6" }}
              >
                <AlertCircle className="w-8 h-8" style={{ color: "#d93025" }} />
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: "#202124" }}
              >
                Erro ao Gerar Aula
              </h3>
              <p
                className="text-sm mb-6 max-w-md mx-auto"
                style={{ color: "#5f6368" }}
              >
                {error}
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleRetry}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                  style={{ backgroundColor: "#e8f0fe", color: "#1967d2" }}
                >
                  <RefreshCw className="w-4 h-4" />
                  Tentar Novamente
                </button>

                <button
                  onClick={handleRegenerate}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                  style={{ backgroundColor: "#f1f3f4", color: "#5f6368" }}
                >
                  Voltar ao Formulário
                </button>
              </div>
            </div>
          )}

          {step === "result" && generatedLesson && (
            <div className="p-6">
              {/* Cabeçalho da Aula Gerada */}
              <div className="mb-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3"
                      style={{ backgroundColor: "#e6f4ea" }}
                    >
                      <CheckCircle
                        className="w-4 h-4"
                        style={{ color: "#188038" }}
                      />
                      <span
                        className="text-sm font-medium"
                        style={{ color: "#188038" }}
                      >
                        Aula Gerada com IA
                      </span>
                    </div>
                    <h3
                      className="text-2xl font-bold mb-2"
                      style={{ color: "#202124" }}
                    >
                      {generatedLesson.title}
                    </h3>
                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2">
                        <BookOpen
                          className="w-4 h-4"
                          style={{ color: "#5f6368" }}
                        />
                        <span className="text-sm" style={{ color: "#5f6368" }}>
                          {generatedLesson.subject} • {generatedLesson.grade}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock
                          className="w-4 h-4"
                          style={{ color: "#5f6368" }}
                        />
                        <span className="text-sm" style={{ color: "#5f6368" }}>
                          {generatedLesson.duration} minutos
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Target
                          className="w-4 h-4"
                          style={{ color: "#5f6368" }}
                        />
                        <span className="text-sm" style={{ color: "#5f6368" }}>
                          Dificuldade: {generatedLesson.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BNCC Info */}
                {generatedLesson.bnccInfo &&
                  generatedLesson.bnccInfo.habilidades.length > 0 && (
                    <div
                      className="mb-6 p-4 rounded-xl border"
                      style={{
                        borderColor: "#e0e0e0",
                        backgroundColor: "#f8f9fa",
                      }}
                    >
                      <h4
                        className="font-bold mb-3 text-sm"
                        style={{ color: "#1967d2" }}
                      >
                        📚 Habilidades BNCC
                      </h4>
                      <ul className="space-y-2">
                        {generatedLesson.bnccInfo.habilidades
                          .slice(0, 3)
                          .map((hab: string, index: number) => (
                            <li
                              key={index}
                              className="text-sm"
                              style={{ color: "#202124" }}
                            >
                              • {hab}
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}

                {/* Objetivos */}
                <div className="mb-6">
                  <h4
                    className="font-bold mb-3 flex items-center gap-2"
                    style={{ color: "#202124" }}
                  >
                    <Target className="w-5 h-5" />
                    Objetivos de Aprendizado
                  </h4>
                  <ul className="space-y-2">
                    {generatedLesson.objectives.map(
                      (objective: string, index: number) => (
                        <li key={index} className="flex items-start gap-3">
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                            style={{ backgroundColor: "#e8f0fe" }}
                          >
                            <span
                              className="text-xs font-medium"
                              style={{ color: "#1967d2" }}
                            >
                              {index + 1}
                            </span>
                          </div>
                          <span style={{ color: "#202124" }}>{objective}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                {/* Plano de Aula */}
                <div className="mb-6">
                  <h4
                    className="font-bold mb-4 flex items-center gap-2"
                    style={{ color: "#202124" }}
                  >
                    <BookOpen className="w-5 h-5" />
                    Plano de Aula
                  </h4>
                  <div className="space-y-4">
                    {Object.values(generatedLesson.lessonPlan).map(
                      (section: any, index: number) => (
                        <div
                          key={index}
                          className="p-4 rounded-xl border"
                          style={{
                            borderColor: "#e0e0e0",
                            backgroundColor: "#f8f9fa",
                          }}
                        >
                          <h5
                            className="font-bold mb-2 text-lg"
                            style={{ color: "#1967d2" }}
                          >
                            {section.title}
                          </h5>
                          <p className="mb-3" style={{ color: "#5f6368" }}>
                            {section.description}
                          </p>
                          <div>
                            <span
                              className="text-sm font-medium mb-2 block"
                              style={{ color: "#202124" }}
                            >
                              Atividades:
                            </span>
                            <ul className="space-y-2">
                              {section.activities.map(
                                (activity: string, i: number) => (
                                  <li
                                    key={i}
                                    className="flex items-center gap-2"
                                  >
                                    <div
                                      className="w-1.5 h-1.5 rounded-full"
                                      style={{ backgroundColor: "#1967d2" }}
                                    ></div>
                                    <span style={{ color: "#202124" }}>
                                      {activity}
                                    </span>
                                  </li>
                                ),
                              )}
                            </ul>
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                </div>

                {/* Materiais e Atividades */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h4
                      className="font-bold mb-3 flex items-center gap-2"
                      style={{ color: "#202124" }}
                    >
                      <FileText className="w-5 h-5" />
                      Materiais Necessários
                    </h4>
                    <div
                      className="p-4 rounded-xl border"
                      style={{
                        borderColor: "#e0e0e0",
                        backgroundColor: "#f8f9fa",
                      }}
                    >
                      <ul className="space-y-2">
                        {generatedLesson.materials.map(
                          (material: string, index: number) => (
                            <li key={index} className="flex items-center gap-3">
                              <div
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: "#188038" }}
                              ></div>
                              <span style={{ color: "#202124" }}>
                                {material}
                              </span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4
                      className="font-bold mb-3 flex items-center gap-2"
                      style={{ color: "#202124" }}
                    >
                      <Wand2 className="w-5 h-5" />
                      Atividades Sugeridas
                    </h4>
                    <div className="space-y-3">
                      {generatedLesson.activities.map(
                        (activity: any, index: number) => (
                          <div
                            key={index}
                            className="p-3 rounded-lg border"
                            style={{
                              borderColor: "#e0e0e0",
                              backgroundColor: "#f8f9fa",
                            }}
                          >
                            <div className="flex items-start justify-between mb-1">
                              <span
                                className="font-medium"
                                style={{ color: "#202124" }}
                              >
                                {activity.title}
                              </span>
                              <span
                                className="text-xs px-2 py-1 rounded-full"
                                style={{
                                  backgroundColor: "#e8f0fe",
                                  color: "#1967d2",
                                }}
                              >
                                {activity.duration} min
                              </span>
                            </div>
                            <p className="text-sm" style={{ color: "#5f6368" }}>
                              {activity.description}
                            </p>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Ações */}
              <div className="border-t pt-6" style={{ borderColor: "#e0e0e0" }}>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleSaveLesson}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                    style={{ backgroundColor: "#e6f4ea", color: "#188038" }}
                  >
                    <Save className="w-4 h-4" />
                    Salvar Aula
                  </button>

                  <button
                    onClick={handleCopyLesson}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                    style={{ backgroundColor: "#fef7e0", color: "#f9ab00" }}
                  >
                    <Copy className="w-4 h-4" />
                    Copiar Conteúdo
                  </button>

                  <button
                    onClick={handleDownloadLesson}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                    style={{ backgroundColor: "#e8f0fe", color: "#1967d2" }}
                  >
                    <Download className="w-4 h-4" />
                    Exportar JSON
                  </button>

                  <button
                    onClick={handleRegenerate}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md ml-auto"
                    style={{ backgroundColor: "#fce8e6", color: "#d93025" }}
                  >
                    <RefreshCw className="w-4 h-4" />
                    Gerar Novamente
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="p-4 border-t flex justify-between items-center"
          style={{ borderColor: "#e0e0e0" }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "#fef7e0" }}
            >
              <Lightbulb className="w-4 h-4" style={{ color: "#f9ab00" }} />
            </div>
            <span className="text-sm" style={{ color: "#5f6368" }}>
              Dica: Quanto mais detalhes você fornecer, mais personalizada será
              sua aula!
            </span>
          </div>

          <div className="flex items-center gap-3">
            {step === "result" && (
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg font-medium transition hover:bg-gray-100"
                style={{ color: "#5f6368" }}
              >
                Fechar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
