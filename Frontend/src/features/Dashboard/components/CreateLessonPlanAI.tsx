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
  initialData?: {
    topic?: string;
    subject?: string;
    grade?: string;
  };
}

type LessonType = "teorica" | "pratica" | "discussao" | "projeto" | "hibrida";
type Difficulty = "basica" | "intermediaria" | "avancada";
type Duration = "45" | "60" | "90" | "120";

export default function CreateLessonAI({
  onClose,
  onSave,
  initialData,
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
    titulo: "",
    disciplina: "",
    serie: "9º Ano",
    tema: "",
    objetivo: "",
    tipo_aula: "hibrida" as LessonType,
    duracao: "60 minutos",
    nivel_dificuldade: "intermediaria" as Difficulty,
    quantidade_alunos: 30,
    incluir_atividades: true,
    incluir_materiais: true,
    incluir_avaliacao: true,
    instrucoes_personalizadas: "",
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
    { value: "teorica", label: "Teórica", icon: FileText },
    { value: "discussao", label: "Discussão", icon: Users },
    { value: "pratica", label: "Prática", icon: Wand2 },
    { value: "projeto", label: "Projeto", icon: Lightbulb },
    { value: "hibrida", label: "Híbrida", icon: Sparkles },
  ];

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Effect to apply initialData
  React.useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({
        ...prev,
        tema: initialData.topic || prev.tema,
        disciplina: initialData.subject || prev.disciplina,
        serie: initialData.grade || prev.serie,
      }));
    }
  }, [initialData]);

  const handleGenerateLesson = async () => {
    setStep("loading");
    setError("");
    setLoadingMessage("Conectando ao servidor N8N...");

    try {
      // Preparar payload no formato esperado pelo N8N
      const payload = {
        disciplina: formData.disciplina,
        serie: formData.serie,
        tema: formData.tema,
        objetivo: formData.objetivo || "Objetivo não especificado",
        titulo: formData.titulo || `Plano de aula - ${formData.tema}`,
        duracao: formData.duracao,
        tipo_aula: formData.tipo_aula,
        nivel_dificuldade: formData.nivel_dificuldade,
        quantidade_alunos: formData.quantidade_alunos,
        incluir_atividades: formData.incluir_atividades,
        incluir_materiais: formData.incluir_materiais,
        incluir_avaliacao: formData.incluir_avaliacao,
        origem: "webapp",
        data_solicitacao: new Date().toISOString(),
      };

      console.log("📤 Enviando requisição para N8N:", payload);

      setLoadingMessage("Enviando dados para a IA...");

      // URL do webhook N8N - ALTERE AQUI PARA A URL DO SEU N8N
      const N8N_WEBHOOK_URL = "https://brennovic08.app.n8n.cloud/webhook/11d239d1-88ab-47d7-af7c-316f4e863405";
      
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      console.log("📨 Status da resposta N8N:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ Erro da resposta:", errorText);
        throw new Error(`Erro HTTP ${response.status}: ${errorText}`);
      }

      setLoadingMessage("Processando resposta da IA...");
      const result = await response.json();

      console.log("✅ Resposta recebida do N8N:", result);

      if (!result.success) {
        throw new Error(result.error || "Erro ao gerar plano de aula");
      }

      // Transformar dados do N8N para o formato esperado pelo componente
      const lessonData = transformN8NResponse(result, formData);

      setGeneratedLesson(lessonData);
      setStep("result");
    } catch (err: any) {
      console.error("❌ Erro ao gerar aula:", err);

      let errorMessage = "Erro desconhecido ao gerar aula";

      if (err.message.includes("Failed to fetch")) {
        errorMessage =
          "Não foi possível conectar ao servidor N8N. Verifique a URL do webhook e se o fluxo está ativo.";
      } else if (err.message.includes("Timeout")) {
        errorMessage = "A requisição demorou muito. Tente novamente.";
      } else {
        errorMessage = err.message;
      }

      setError(errorMessage);
      setStep("error");
    }
  };

  const transformN8NResponse = (n8nResponse: any, formData: any) => {
    console.log("📊 Transformando resposta N8N:", n8nResponse);

    // Acessar o objeto plano_aula da resposta
    const planoAula = n8nResponse.plano_aula || {};
    const identificacao = planoAula.identificacao || {};

    // Extrair informações básicas
    const disciplina = n8nResponse.disciplina || formData.disciplina;
    const serie = n8nResponse.serie || formData.serie;
    const tema = n8nResponse.tema || formData.tema;

    // Processar objetivos
    let objectives: string[] = [];

    if (
      planoAula.objetivos_especificos &&
      Array.isArray(planoAula.objetivos_especificos)
    ) {
      objectives = planoAula.objetivos_especificos
        .map((obj: string) => obj.replace(/^- /, "").trim())
        .filter(Boolean)
        .slice(0, 5);
    }

    if (objectives.length === 0 && planoAula.objetivo_geral) {
      objectives = [planoAula.objetivo_geral];
    }

    if (objectives.length === 0) {
      objectives = [
        "Compreender os conceitos fundamentais do tema",
        "Aplicar o conhecimento em situações práticas",
        "Desenvolver habilidades de análise crítica",
      ];
    }

    // Processar desenvolvimento da aula
    const lessonPlan: any = {};
    const desenvolvimento = planoAula.desenvolvimento_aula || {};

    // Momento 1 - Introdução
    if (desenvolvimento.momento_1) {
      lessonPlan.introduction = {
        title: desenvolvimento.momento_1.titulo || "Introdução",
        time: desenvolvimento.momento_1.tempo || "15 minutos",
        description: desenvolvimento.momento_1.descricao || "Apresentação do tema",
        activities: [
          desenvolvimento.momento_1.descricao || "Introdução ao tema",
          "Ativação de conhecimentos prévios",
          "Apresentação dos objetivos",
        ],
      };
    }

    // Momento 2 - Desenvolvimento
    if (desenvolvimento.momento_2) {
      lessonPlan.development = {
        title: desenvolvimento.momento_2.titulo || "Desenvolvimento",
        time: desenvolvimento.momento_2.tempo || "25 minutos",
        description: desenvolvimento.momento_2.descricao || "Desenvolvimento dos conceitos",
        activities: [
          desenvolvimento.momento_2.descricao || "Explicação dos conceitos",
          "Exemplos práticos",
          "Discussão interativa",
        ],
      };
    }

    // Momento 3 - Prática
    if (desenvolvimento.momento_3) {
      lessonPlan.practice = {
        title: desenvolvimento.momento_3.titulo || "Prática",
        time: desenvolvimento.momento_3.tempo || "15 minutos",
        description: desenvolvimento.momento_3.descricao || "Aplicação prática",
        activities: [
          desenvolvimento.momento_3.descricao || "Exercícios práticos",
          "Trabalho em grupo",
          "Resolução de problemas",
        ],
      };
    }

    // Momento 4 - Encerramento
    if (desenvolvimento.momento_4) {
      lessonPlan.conclusion = {
        title: desenvolvimento.momento_4.titulo || "Encerramento",
        time: desenvolvimento.momento_4.tempo || "5 minutos",
        description: desenvolvimento.momento_4.descricao || "Síntese e fechamento",
        activities: [
          desenvolvimento.momento_4.descricao || "Revisão dos conceitos",
          "Avaliação formativa",
          "Próximos passos",
        ],
      };
    }

    // Processar atividades
    const activities: any[] = [];
    
    if (planoAula.atividade_proposta) {
      activities.push({
        title: "Atividade Principal",
        description: planoAula.atividade_proposta,
        duration: 20,
        type: "practice",
      });
    }

    if (planoAula.conteudos_programaticos && Array.isArray(planoAula.conteudos_programaticos)) {
      planoAula.conteudos_programaticos.slice(0, 3).forEach((conteudo: string, index: number) => {
        activities.push({
          title: `Conteúdo ${index + 1}`,
          description: conteudo.replace(/^- /, ""),
          duration: 15,
          type: "conceptual",
        });
      });
    }

    // Garantir pelo menos 2 atividades
    if (activities.length === 0) {
      activities.push(
        {
          title: "Atividade Teórica",
          description: "Explicação e demonstração dos conceitos",
          duration: 20,
          type: "conceptual",
        },
        {
          title: "Atividade Prática",
          description: "Exercícios e aplicação do conhecimento",
          duration: 25,
          type: "practice",
        }
      );
    }

    // Processar materiais
    const materials: string[] = [];
    if (planoAula.recursos_didaticos && Array.isArray(planoAula.recursos_didaticos)) {
      planoAula.recursos_didaticos.forEach((recurso: string) => {
        if (typeof recurso === "string") {
          materials.push(recurso.replace(/^- /, "").trim());
        }
      });
    }

    if (materials.length === 0) {
      materials.push(
        "Projetor e computador",
        "Material didático impresso",
        "Quadro branco e marcadores",
        "Recursos multimídia",
      );
    }

    // Processar avaliação
    const assessment = {
      formative: ["Observação da participação", "Feedback durante atividades"],
      summative: ["Tarefa prática", "Avaliação escrita"],
    };

    if (planoAula.avaliacao) {
      if (planoAula.avaliacao.formativa && Array.isArray(planoAula.avaliacao.formativa)) {
        assessment.formative = planoAula.avaliacao.formativa
          .map((item: string) => item.replace(/^- /, "").trim())
          .filter(Boolean)
          .slice(0, 3);
      }

      if (planoAula.avaliacao.somativa && Array.isArray(planoAula.avaliacao.somativa)) {
        assessment.summative = planoAula.avaliacao.somativa
          .map((item: string) => item.replace(/^- /, "").trim())
          .filter(Boolean)
          .slice(0, 3);
      }
    }

    // Processar habilidades BNCC
    const bnccInfo: {
      competencias: string[];
      habilidades: string[];
      objetosConhecimento: string[];
    } = {
      competencias: [],
      habilidades: [],
      objetosConhecimento: [],
    };

    if (planoAula.habilidades_bncc && Array.isArray(planoAula.habilidades_bncc)) {
      planoAula.habilidades_bncc.forEach((habilidade: any) => {
        if (typeof habilidade === "object" && habilidade.descricao) {
          const codigo = habilidade.codigo || "";
          const descricao = habilidade.descricao || "";
          bnccInfo.habilidades.push(`${codigo}: ${descricao}`.trim());
        } else if (typeof habilidade === "string") {
          bnccInfo.habilidades.push(habilidade);
        }
      });
    }

    // Processar conteúdos programáticos para objetos de conhecimento
    if (planoAula.conteudos_programaticos && Array.isArray(planoAula.conteudos_programaticos)) {
      bnccInfo.objetosConhecimento = planoAula.conteudos_programaticos
        .map((c: string) => c.replace(/^- /, "").trim())
        .filter(Boolean);
    }

    // Recursos tecnológicos
    const techResources = [
      "Apresentação multimídia (PowerPoint/Google Slides)",
      "Vídeos educativos relacionados ao tema",
      "Ferramentas de avaliação online (Kahoot, Quizizz)",
      "Plataformas colaborativas",
    ];

    // Justificativa e metodologia
    const justification = planoAula.justificativa || 
      `Esta aula sobre ${tema} é fundamental para o desenvolvimento das competências previstas na BNCC para ${serie}.`;
    
    const methodology = planoAula.metodologia || 
      "Metodologia ativa com foco na participação dos alunos e construção coletiva do conhecimento.";

    // Retornar objeto formatado
    return {
      id: Date.now().toString(),
      title: formData.titulo || identificacao.tema || tema,
      subject: disciplina,
      grade: serie,
      topic: tema,
      objectives,
      duration: parseInt(formData.duracao) || 60,
      difficulty: formData.nivel_dificuldade,
      lessonType: formData.tipo_aula,
      lessonPlan,
      activities,
      materials,
      assessment,
      justification,
      methodology,
      differentiation: {
        forStruggling: planoAula.recuperacao_aprendizagem || [
          "Explicação individualizada",
          "Material de apoio simplificado",
          "Exercícios de reforço",
        ],
        forAdvanced: [
          "Desafios extras",
          "Pesquisa complementar",
          "Projetos de aprofundamento",
        ],
      },
      techResources,
      keywords: [disciplina, tema, serie].filter(Boolean),
      createdAt: n8nResponse.metadata?.generatedAt || new Date().toISOString(),
      aiGenerated: true,
      estimatedPreparationTime: "30-45 minutos",
      bnccInfo,
      references: planoAula.referencias || [
        "BRASIL. Base Nacional Comum Curricular. Brasília: MEC, 2018.",
      ],
      rawN8NData: n8nResponse, // Manter dados originais para debug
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
PLANO DE AULA: ${generatedLesson.title}
═══════════════════════════════════════════════════

IDENTIFICAÇÃO
─────────────────────────────────────────────────
Disciplina: ${generatedLesson.subject}
Série/Ano: ${generatedLesson.grade}
Tema: ${generatedLesson.topic}
Duração: ${generatedLesson.duration} minutos
Tipo: ${generatedLesson.lessonType}
Nível: ${generatedLesson.difficulty}

OBJETIVOS DE APRENDIZAGEM
─────────────────────────────────────────────────
${generatedLesson.objectives.map((obj: string, i: number) => `${i + 1}. ${obj}`).join("\n")}

${generatedLesson.bnccInfo && generatedLesson.bnccInfo.habilidades.length > 0 ? `
HABILIDADES BNCC
─────────────────────────────────────────────────
${generatedLesson.bnccInfo.habilidades.map((hab: string) => `• ${hab}`).join("\n")}
` : ""}

${generatedLesson.justification ? `
JUSTIFICATIVA
─────────────────────────────────────────────────
${generatedLesson.justification}
` : ""}

${generatedLesson.methodology ? `
METODOLOGIA
─────────────────────────────────────────────────
${generatedLesson.methodology}
` : ""}

DESENVOLVIMENTO DA AULA
─────────────────────────────────────────────────
${Object.values(generatedLesson.lessonPlan)
  .map((section: any) => `
📍 ${section.title} ${section.time ? `(${section.time})` : ""}
   ${section.description}
   
   Atividades:
${section.activities.map((act: string) => `   • ${act}`).join("\n")}
`)
  .join("\n")}

ATIVIDADES DETALHADAS
─────────────────────────────────────────────────
${generatedLesson.activities.map((act: any, i: number) => `
${i + 1}. ${act.title} (${act.duration} minutos)
   ${act.description}
   Tipo: ${act.type}
`).join("\n")}

MATERIAIS E RECURSOS
─────────────────────────────────────────────────
${generatedLesson.materials.map((mat: string) => `• ${mat}`).join("\n")}

RECURSOS TECNOLÓGICOS
─────────────────────────────────────────────────
${generatedLesson.techResources.map((tech: string) => `• ${tech}`).join("\n")}

AVALIAÇÃO
─────────────────────────────────────────────────
Formativa:
${generatedLesson.assessment.formative.map((item: string) => `• ${item}`).join("\n")}

Somativa:
${generatedLesson.assessment.summative.map((item: string) => `• ${item}`).join("\n")}

DIFERENCIAÇÃO
─────────────────────────────────────────────────
Para alunos com dificuldades:
${generatedLesson.differentiation.forStruggling.map((item: string) => `• ${item}`).join("\n")}

Para alunos avançados:
${generatedLesson.differentiation.forAdvanced.map((item: string) => `• ${item}`).join("\n")}

${generatedLesson.references && generatedLesson.references.length > 0 ? `
REFERÊNCIAS
─────────────────────────────────────────────────
${generatedLesson.references.map((ref: string) => `• ${ref}`).join("\n")}
` : ""}

═══════════════════════════════════════════════════
Gerado em: ${new Date(generatedLesson.createdAt).toLocaleString("pt-BR")}
Plano gerado por IA - Revise e adapte conforme necessário
    `.trim();

    navigator.clipboard.writeText(lessonText);
    alert("✅ Conteúdo da aula copiado para a área de transferência!");
  };

  const handleDownloadLesson = () => {
    const lessonData = {
      ...generatedLesson,
      exportDate: new Date().toISOString(),
      format: "EduAI Lesson Plan",
      version: "3.0",
    };

    const blob = new Blob([JSON.stringify(lessonData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `plano-aula-${generatedLesson.topic?.replace(/\s+/g, "-").toLowerCase() || "gerado"}-${Date.now()}.json`;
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
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-100">
              <Brain className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Criar Aula com IA
              </h2>
              <p className="text-sm text-gray-600">
                Planos de aula alinhados à BNCC gerados por IA
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          {step === "form" && (
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Título */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Título da Aula (opcional)
                  </label>
                  <input
                    type="text"
                    value={formData.titulo}
                    onChange={(e) => handleChange("titulo", e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Ex: Introdução às Frações"
                  />
                </div>

                {/* Matéria */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Disciplina *
                  </label>
                  <select
                    value={formData.disciplina}
                    onChange={(e) => handleChange("disciplina", e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  >
                    <option value="">Selecione uma disciplina</option>
                    {subjectOptions.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Série */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Série/Ano *
                  </label>
                  <select
                    value={formData.serie}
                    onChange={(e) => handleChange("serie", e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  >
                    {gradeOptions.map((grade) => (
                      <option key={grade} value={grade}>
                        {grade}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tema */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Tema Principal *
                  </label>
                  <input
                    type="text"
                    value={formData.tema}
                    onChange={(e) => handleChange("tema", e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Ex: Frações equivalentes, Revolução Industrial..."
                    required
                  />
                </div>

                {/* Objetivo */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Objetivo da Aula
                  </label>
                  <textarea
                    value={formData.objetivo}
                    onChange={(e) => handleChange("objetivo", e.target.value)}
                    rows={3}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Descreva o que os alunos devem aprender nesta aula..."
                  />
                </div>

                {/* Duração */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Duração *
                  </label>
                  <select
                    value={formData.duracao}
                    onChange={(e) => handleChange("duracao", e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  >
                    <option value="45 minutos">45 minutos</option>
                    <option value="60 minutos">60 minutos</option>
                    <option value="90 minutos">90 minutos</option>
                    <option value="120 minutos">120 minutos</option>
                  </select>
                </div>

                {/* Quantidade de alunos */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Quantidade de Alunos
                  </label>
                  <input
                    type="number"
                    value={formData.quantidade_alunos}
                    onChange={(e) =>
                      handleChange("quantidade_alunos", parseInt(e.target.value))
                    }
                    min="1"
                    max="100"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                {/* Tipo de Aula */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Tipo de Aula *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {lessonTypeOptions.map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() => handleChange("tipo_aula", type.value)}
                          className={`p-4 rounded-xl border-2 transition flex flex-col items-center gap-2 ${
                            formData.tipo_aula === type.value
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-200 hover:border-blue-300 bg-white"
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 ${
                              formData.tipo_aula === type.value
                                ? "text-blue-600"
                                : "text-gray-400"
                            }`}
                          />
                          <span
                            className={`text-sm font-medium ${
                              formData.tipo_aula === type.value
                                ? "text-blue-600"
                                : "text-gray-700"
                            }`}
                          >
                            {type.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Nível de Dificuldade */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Nível de Dificuldade
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: "basica", label: "Básica" },
                      { value: "intermediaria", label: "Intermediária" },
                      { value: "avancada", label: "Avançada" },
                    ].map((level) => (
                      <button
                        key={level.value}
                        type="button"
                        onClick={() =>
                          handleChange("nivel_dificuldade", level.value)
                        }
                        className={`p-3 rounded-lg border-2 transition ${
                          formData.nivel_dificuldade === level.value
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-gray-200 hover:border-blue-300 text-gray-700"
                        }`}
                      >
                        {level.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Configurações Adicionais */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Incluir no Plano de Aula
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                      <input
                        type="checkbox"
                        checked={formData.incluir_atividades}
                        onChange={(e) =>
                          handleChange("incluir_atividades", e.target.checked)
                        }
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                      />
                      <div>
                        <p className="font-medium text-sm text-gray-900">
                          Atividades
                        </p>
                        <p className="text-xs text-gray-500">
                          Exercícios e dinâmicas
                        </p>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                      <input
                        type="checkbox"
                        checked={formData.incluir_materiais}
                        onChange={(e) =>
                          handleChange("incluir_materiais", e.target.checked)
                        }
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                      />
                      <div>
                        <p className="font-medium text-sm text-gray-900">
                          Materiais
                        </p>
                        <p className="text-xs text-gray-500">
                          Lista de recursos
                        </p>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                      <input
                        type="checkbox"
                        checked={formData.incluir_avaliacao}
                        onChange={(e) =>
                          handleChange("incluir_avaliacao", e.target.checked)
                        }
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                      />
                      <div>
                        <p className="font-medium text-sm text-gray-900">
                          Avaliação
                        </p>
                        <p className="text-xs text-gray-500">
                          Critérios de avaliação
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Instruções Personalizadas */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Instruções Personalizadas (Opcional)
                  </label>
                  <textarea
                    value={formData.instrucoes_personalizadas}
                    onChange={(e) =>
                      handleChange("instrucoes_personalizadas", e.target.value)
                    }
                    rows={2}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Ex: Foco em metodologias ativas, usar exemplos do cotidiano brasileiro..."
                  />
                </div>
              </div>

              {/* Botão Gerar */}
              <div className="flex justify-end gap-3">
                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl text-gray-700 font-medium transition hover:bg-gray-100"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleGenerateLesson}
                  disabled={!formData.disciplina || !formData.tema}
                  className="flex items-center gap-3 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium transition hover:bg-blue-700 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-600"
                >
                  <Sparkles className="w-5 h-5" />
                  Gerar Plano de Aula com IA
                </button>
              </div>
            </div>
          )}

          {step === "loading" && (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-6">
                <Brain className="w-8 h-8 text-blue-600 animate-pulse" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                Gerando sua aula...
              </h3>
              <p className="text-sm mb-6 text-gray-600">{loadingMessage}</p>
              <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden mx-auto">
                <div
                  className="h-full bg-blue-600 rounded-full"
                  style={{
                    width: "100%",
                    animation: "loading 2s ease-in-out infinite",
                  }}
                ></div>
              </div>
              <style>
                {`
                  @keyframes loading {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                  }
                `}
              </style>
              <p className="text-xs mt-4 text-gray-500">
                A IA está consultando a BNCC e gerando conteúdo personalizado...
              </p>
              <p className="text-xs mt-2 text-gray-400">
                Isso pode levar de 15 a 60 segundos
              </p>
            </div>
          )}

          {step === "error" && (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-6">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                Erro ao Gerar Aula
              </h3>
              <div className="max-w-md mx-auto mb-6">
                <p className="text-sm text-gray-600 mb-4">{error}</p>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-left">
                  <p className="text-sm text-yellow-800 font-medium mb-2">
                    💡 Dicas de solução:
                  </p>
                  <ul className="text-xs text-yellow-700 space-y-1">
                    <li>• Verifique se o fluxo N8N está ativo</li>
                    <li>• Confirme a URL do webhook no código</li>
                    <li>
                      • Verifique se há erros no console do navegador (F12)
                    </li>
                    <li>• Tente novamente em alguns segundos</li>
                  </ul>
                </div>
              </div>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleRetry}
                  className="flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white font-medium transition hover:bg-blue-700"
                >
                  <RefreshCw className="w-4 h-4" />
                  Tentar Novamente
                </button>

                <button
                  onClick={handleRegenerate}
                  className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gray-100 text-gray-700 font-medium transition hover:bg-gray-200"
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
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 mb-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-700">
                        Aula Gerada com Sucesso
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-gray-900">
                      {generatedLesson.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        <span className="text-sm">
                          {generatedLesson.subject} • {generatedLesson.grade}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">
                          {generatedLesson.duration} minutos
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        <span className="text-sm">
                          Nível: {generatedLesson.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BNCC Info */}
                {generatedLesson.bnccInfo &&
                  generatedLesson.bnccInfo.habilidades.length > 0 && (
                    <div className="mb-6 p-4 rounded-xl border border-blue-200 bg-blue-50">
                      <h4 className="font-bold mb-3 text-sm text-blue-900 flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Habilidades BNCC
                      </h4>
                      <ul className="space-y-2">
                        {generatedLesson.bnccInfo.habilidades
                          .slice(0, 4)
                          .map((hab: string, index: number) => (
                            <li
                              key={index}
                              className="text-sm text-blue-800 flex items-start gap-2"
                            >
                              <span className="text-blue-600 mt-1">•</span>
                              <span>{hab}</span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}

                {/* Justificativa */}
                {generatedLesson.justification && (
                  <div className="mb-6 p-4 rounded-xl border border-gray-200 bg-gray-50">
                    <h4 className="font-bold mb-2 text-gray-900">
                      Justificativa
                    </h4>
                    <p className="text-sm text-gray-700">
                      {generatedLesson.justification}
                    </p>
                  </div>
                )}

                {/* Objetivos */}
                <div className="mb-6">
                  <h4 className="font-bold mb-3 flex items-center gap-2 text-gray-900">
                    <Target className="w-5 h-5 text-blue-600" />
                    Objetivos de Aprendizado
                  </h4>
                  <ul className="space-y-2">
                    {generatedLesson.objectives.map(
                      (objective: string, index: number) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-blue-100">
                            <span className="text-xs font-medium text-blue-600">
                              {index + 1}
                            </span>
                          </div>
                          <span className="text-gray-700">{objective}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                {/* Metodologia */}
                {generatedLesson.methodology && (
                  <div className="mb-6 p-4 rounded-xl border border-purple-200 bg-purple-50">
                    <h4 className="font-bold mb-2 text-purple-900">
                      Metodologia
                    </h4>
                    <p className="text-sm text-purple-800">
                      {generatedLesson.methodology}
                    </p>
                  </div>
                )}

                {/* Plano de Aula */}
                <div className="mb-6">
                  <h4 className="font-bold mb-4 flex items-center gap-2 text-gray-900">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                    Desenvolvimento da Aula
                  </h4>
                  <div className="space-y-4">
                    {Object.values(generatedLesson.lessonPlan).map(
                      (section: any, index: number) => (
                        <div
                          key={index}
                          className="p-4 rounded-xl border border-gray-200 bg-white shadow-sm"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="font-bold text-lg text-blue-600">
                              {section.title}
                            </h5>
                            {section.time && (
                              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                {section.time}
                              </span>
                            )}
                          </div>
                          <p className="mb-3 text-gray-600">
                            {section.description}
                          </p>
                          <div>
                            <span className="text-sm font-medium mb-2 block text-gray-700">
                              Atividades:
                            </span>
                            <ul className="space-y-2">
                              {section.activities.map(
                                (activity: string, i: number) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-2"
                                  >
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2"></div>
                                    <span className="text-gray-700">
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
                    <h4 className="font-bold mb-3 flex items-center gap-2 text-gray-900">
                      <FileText className="w-5 h-5 text-green-600" />
                      Materiais Necessários
                    </h4>
                    <div className="p-4 rounded-xl border border-gray-200 bg-white">
                      <ul className="space-y-2">
                        {generatedLesson.materials.map(
                          (material: string, index: number) => (
                            <li key={index} className="flex items-center gap-3">
                              <div className="w-2 h-2 rounded-full bg-green-500"></div>
                              <span className="text-gray-700">{material}</span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold mb-3 flex items-center gap-2 text-gray-900">
                      <Wand2 className="w-5 h-5 text-purple-600" />
                      Atividades Sugeridas
                    </h4>
                    <div className="space-y-3">
                      {generatedLesson.activities
                        .slice(0, 3)
                        .map((activity: any, index: number) => (
                          <div
                            key={index}
                            className="p-3 rounded-lg border border-gray-200 bg-white"
                          >
                            <div className="flex items-start justify-between mb-1">
                              <span className="font-medium text-gray-900">
                                {activity.title}
                              </span>
                              <span className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700">
                                {activity.duration} min
                              </span>
                            </div>
                            <p className="text-sm text-gray-600">
                              {activity.description}
                            </p>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Avaliação */}
                <div className="mb-8 p-4 rounded-xl border border-gray-200 bg-white">
                  <h4 className="font-bold mb-3 text-gray-900">Avaliação</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm font-medium text-gray-700 mb-2 block">
                        Formativa:
                      </span>
                      <ul className="space-y-1">
                        {generatedLesson.assessment.formative.map(
                          (item: string, i: number) => (
                            <li
                              key={i}
                              className="text-sm text-gray-600 flex items-center gap-2"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                              {item}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700 mb-2 block">
                        Somativa:
                      </span>
                      <ul className="space-y-1">
                        {generatedLesson.assessment.summative.map(
                          (item: string, i: number) => (
                            <li
                              key={i}
                              className="text-sm text-gray-600 flex items-center gap-2"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                              {item}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ações */}
              <div className="border-t border-gray-200 pt-6">
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleSaveLesson}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition bg-green-100 text-green-700 hover:bg-green-200"
                  >
                    <Save className="w-4 h-4" />
                    Salvar Aula
                  </button>

                  <button
                    onClick={handleCopyLesson}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                  >
                    <Copy className="w-4 h-4" />
                    Copiar Conteúdo
                  </button>

                  <button
                    onClick={handleDownloadLesson}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition bg-blue-100 text-blue-700 hover:bg-blue-200"
                  >
                    <Download className="w-4 h-4" />
                    Exportar JSON
                  </button>

                  <button
                    onClick={handleRegenerate}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition bg-gray-100 text-gray-700 hover:bg-gray-200 ml-auto"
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
        <div className="p-4 border-t border-gray-200 flex justify-between items-center bg-gray-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-yellow-100">
              <Lightbulb className="w-4 h-4 text-yellow-600" />
            </div>
            <span className="text-sm text-gray-600">
              Dica: Quanto mais detalhes, mais personalizada será sua aula!
            </span>
          </div>

          <div className="flex items-center gap-3">
            {step === "result" && (
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg font-medium transition text-gray-700 hover:bg-gray-200"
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