import React, { useState } from "react";
import {
  Sparkles,
  Presentation,
  Palette,
  Layout,
  Image,
  Type,
  Film,
  Download,
  Copy,
  RefreshCw,
  X,
  Save,
  CheckCircle,
  Wand2,
  Settings,
  Lightbulb,
  Eye,
} from "lucide-react";

interface CreateSlidesAIProps {
  onClose?: () => void;
  onSave?: (slides: any) => void;
}

type SlideStyle =
  | "modern"
  | "minimal"
  | "corporate"
  | "educational"
  | "creative";
type ColorScheme = "blue" | "green" | "purple" | "red" | "dark";
type SlideCount = "10" | "15" | "20" | "25" | "30";

export default function CreateSlidesAI({
  onClose,
  onSave,
}: CreateSlidesAIProps) {
  const [step, setStep] = useState<"form" | "loading" | "result">("form");
  const [generatedSlides, setGeneratedSlides] = useState<any>(null);
  const [selectedSlide, setSelectedSlide] = useState<number>(0);

  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    topic: "",
    audience: "Estudantes",
    slideStyle: "educational" as SlideStyle,
    colorScheme: "blue" as ColorScheme,
    slideCount: "15" as SlideCount,
    includeImages: true,
    includeDiagrams: true,
    includeExamples: true,
    includeSummary: true,
    customInstructions: "",
  });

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
    "Filosofia",
    "Sociologia",
  ];

  const audienceOptions = [
    "Estudantes",
    "Professores",
    "Pais",
    "Administradores",
    "Público Geral",
  ];

  const slideStyleOptions = [
    { value: "modern", label: "Moderno", icon: Sparkles, color: "#1967d2" },
    { value: "minimal", label: "Minimalista", icon: Layout, color: "#5f6368" },
    {
      value: "corporate",
      label: "Corporativo",
      icon: Settings,
      color: "#188038",
    },
    {
      value: "educational",
      label: "Educacional",
      icon: Presentation,
      color: "#9334e6",
    },
    { value: "creative", label: "Criativo", icon: Wand2, color: "#f9ab00" },
  ];

  const colorSchemeOptions = [
    { value: "blue", label: "Azul", color: "#1967d2", bgColor: "#e8f0fe" },
    { value: "green", label: "Verde", color: "#188038", bgColor: "#e6f4ea" },
    { value: "purple", label: "Roxo", color: "#9334e6", bgColor: "#f3e8ff" },
    { value: "red", label: "Vermelho", color: "#d93025", bgColor: "#fce8e6" },
    { value: "dark", label: "Escuro", color: "#202124", bgColor: "#f1f3f4" },
  ];

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleGenerateSlides = async () => {
    setStep("loading");

    // Simulação de requisição à API de IA
    setTimeout(() => {
      const mockSlides = {
        id: Date.now().toString(),
        title:
          formData.title ||
          `Apresentação sobre ${formData.topic || formData.subject}`,
        subject: formData.subject || "Geral",
        topic: formData.topic,
        audience: formData.audience,
        slideStyle: formData.slideStyle,
        colorScheme: formData.colorScheme,
        slideCount: parseInt(formData.slideCount),

        // Slides gerados
        slides: Array.from(
          { length: parseInt(formData.slideCount) },
          (_, i) => ({
            id: i + 1,
            title: `Slide ${i + 1}`,
            content: `Conteúdo do slide ${i + 1} sobre ${formData.topic || formData.subject}`,
            type:
              i === 0
                ? "title"
                : i === parseInt(formData.slideCount) - 1
                  ? "summary"
                  : i % 3 === 0
                    ? "content"
                    : i % 4 === 0
                      ? "image"
                      : "content",
            notes: `Notas para o apresentador sobre o slide ${i + 1}`,
            estimatedTime:
              i === 0 ? 1 : i === parseInt(formData.slideCount) - 1 ? 2 : 3,
          }),
        ),

        // Estrutura sugerida
        structure: [
          { section: "Introdução", slides: "1-3", time: "5 minutos" },
          {
            section: "Conceitos Fundamentais",
            slides: "4-8",
            time: "10 minutos",
          },
          { section: "Exemplos Práticos", slides: "9-12", time: "8 minutos" },
          { section: "Aplicações", slides: "13-14", time: "5 minutos" },
          { section: "Conclusão", slides: "15", time: "2 minutos" },
        ],

        // Recursos visuais sugeridos
        visualResources: [
          "Gráficos comparativos",
          "Imagens ilustrativas",
          "Diagramas de fluxo",
          "Linhas do tempo",
          "Mapas conceituais",
        ],

        // Elementos interativos sugeridos
        interactiveElements: [
          "Perguntas para reflexão",
          "Atividades em grupo",
          "Quiz rápido",
          "Discussões guiadas",
        ],

        // Metadados
        createdAt: new Date().toISOString(),
        aiGenerated: true,
        estimatedCreationTime: "20-30 minutos",
        exportFormats: ["PPTX", "PDF", "Google Slides"],

        // Dicas de apresentação
        presentationTips: [
          "Mantenha um ritmo constante",
          "Interaja com a audiência",
          "Use exemplos práticos",
          "Reserve tempo para perguntas",
        ],
      };

      setGeneratedSlides(mockSlides);
      setStep("result");
    }, 3000);
  };

  const handleSaveSlides = () => {
    if (generatedSlides && onSave) {
      onSave(generatedSlides);
    }
    alert("Apresentação salva com sucesso!");
  };

  const handleDownloadSlides = (format: string) => {
    console.log(`Baixando slides em formato: ${format}`);
    alert(`Download iniciado em formato ${format}`);
  };

  const handleCopyContent = () => {
    const content = generatedSlides.slides
      .map(
        (slide: any) =>
          `Slide ${slide.id}: ${slide.title}\n${slide.content}\n---`,
      )
      .join("\n\n");

    navigator.clipboard.writeText(content);
    alert("Conteúdo dos slides copiado!");
  };

  const handleRegenerate = () => {
    setStep("form");
    setGeneratedSlides(null);
    setSelectedSlide(0);
  };

  const getSlideColor = () => {
    switch (formData.colorScheme) {
      case "blue":
        return "#1967d2";
      case "green":
        return "#188038";
      case "purple":
        return "#9334e6";
      case "red":
        return "#d93025";
      case "dark":
        return "#202124";
      default:
        return "#1967d2";
    }
  };

  const getSlideBgColor = () => {
    switch (formData.colorScheme) {
      case "blue":
        return "#e8f0fe";
      case "green":
        return "#e6f4ea";
      case "purple":
        return "#f3e8ff";
      case "red":
        return "#fce8e6";
      case "dark":
        return "#f1f3f4";
      default:
        return "#e8f0fe";
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-(--card-bg) rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden border border-(--border-color)">
        {/* Header */}
        <div
          className="p-6 border-b flex items-center justify-between"
          style={{ borderColor: "#e0e0e0" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: getSlideBgColor() }}
            >
              <Presentation
                className="w-6 h-6"
                style={{ color: getSlideColor() }}
              />
            </div>
            <div>
              <h2
                className="text-2xl font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                Criar Slides com IA
              </h2>
              <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                Apresentações profissionais em minutos
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-(--bg-accent) rounded-lg transition"
          >
            <X className="w-5 h-5" style={{ color: "var(--text-tertiary)" }} />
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
                    style={{ color: "var(--text-primary)" }}
                  >
                    Título da Apresentação *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition bg-(--input-bg)"
                    style={{
                      borderColor: "var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                    placeholder="Ex: Introdução à Álgebra"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Matéria/Área *
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition bg-(--input-bg)"
                    style={{
                      borderColor: "var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <option value="">Selecione uma matéria</option>
                    {subjectOptions.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tópico e Público */}
                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Tópico Principal *
                  </label>
                  <input
                    type="text"
                    value={formData.topic}
                    onChange={(e) => handleChange("topic", e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition bg-(--input-bg)"
                    style={{
                      borderColor: "var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                    placeholder="Ex: Equações de 1º grau, Fotossíntese..."
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Público-alvo *
                  </label>
                  <select
                    value={formData.audience}
                    onChange={(e) => handleChange("audience", e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition bg-(--input-bg)"
                    style={{
                      borderColor: "var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {audienceOptions.map((audience) => (
                      <option key={audience} value={audience}>
                        {audience}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Estilo dos Slides */}
                <div className="md:col-span-2">
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Estilo dos Slides *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {slideStyleOptions.map((style) => {
                      const Icon = style.icon;
                      return (
                        <button
                          key={style.value}
                          type="button"
                          onClick={() =>
                            handleChange("slideStyle", style.value)
                          }
                          className={`p-4 rounded-xl border-2 transition flex flex-col items-center gap-2 ${
                            formData.slideStyle === style.value
                              ? "border-(--primary-color) bg-(--bg-accent)"
                              : "border-(--border-color) hover:border-(--primary-color) bg-(--card-bg)"
                          }`}
                        >
                          <Icon
                            className="w-5 h-5"
                            style={{
                              color:
                                formData.slideStyle === style.value
                                  ? "var(--primary-color)"
                                  : "var(--text-tertiary)",
                            }}
                          />
                          <span
                            className="text-sm font-medium"
                            style={{
                              color:
                                formData.slideStyle === style.value
                                  ? "var(--primary-color)"
                                  : "var(--text-primary)",
                            }}
                          >
                            {style.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Esquema de Cores */}
                <div className="md:col-span-2">
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Esquema de Cores *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {colorSchemeOptions.map((scheme) => (
                      <button
                        key={scheme.value}
                        type="button"
                        onClick={() =>
                          handleChange("colorScheme", scheme.value)
                        }
                        className={`p-4 rounded-xl border-2 transition flex flex-col items-center gap-2 ${
                          formData.colorScheme === scheme.value
                            ? "border-(--primary-color) bg-(--bg-accent)"
                            : "border-(--border-color) hover:border-(--primary-color) bg-(--card-bg)"
                        }`}
                      >
                        <div
                          className="w-8 h-8 rounded-full mb-2"
                          style={{ backgroundColor: scheme.color }}
                        />
                        <span
                          className="text-sm font-medium"
                          style={{
                            color:
                              formData.colorScheme === scheme.value
                                ? "var(--primary-color)"
                                : "var(--text-primary)",
                          }}
                        >
                          {scheme.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Número de Slides */}
                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Número de Slides *
                  </label>
                  <select
                    value={formData.slideCount}
                    onChange={(e) => handleChange("slideCount", e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition bg-(--input-bg)"
                    style={{
                      borderColor: "var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <option value="10">10 slides</option>
                    <option value="15">15 slides</option>
                    <option value="20">20 slides</option>
                    <option value="25">25 slides</option>
                    <option value="30">30 slides</option>
                  </select>
                </div>

                {/* Elementos Incluídos */}
                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Elementos Incluídos
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <label
                      className="flex items-center gap-2 p-2 border rounded-lg cursor-pointer hover:bg-(--bg-accent) transition"
                      style={{ borderColor: "var(--border-color)" }}
                    >
                      <input
                        type="checkbox"
                        checked={formData.includeImages}
                        onChange={(e) =>
                          handleChange("includeImages", e.target.checked)
                        }
                        className="w-4 h-4 rounded"
                        style={{ accentColor: "var(--primary-color)" }}
                      />
                      <div className="flex items-center gap-1">
                        <Image
                          className="w-4 h-4"
                          style={{ color: "var(--text-tertiary)" }}
                        />
                        <span
                          className="text-sm"
                          style={{ color: "var(--text-primary)" }}
                        >
                          Imagens
                        </span>
                      </div>
                    </label>

                    <label
                      className="flex items-center gap-2 p-2 border rounded-lg cursor-pointer hover:bg-gray-50 transition"
                      style={{ borderColor: "#e0e0e0" }}
                    >
                      <input
                        type="checkbox"
                        checked={formData.includeDiagrams}
                        onChange={(e) =>
                          handleChange("includeDiagrams", e.target.checked)
                        }
                        className="w-4 h-4 rounded"
                      />
                      <div className="flex items-center gap-1">
                        <Layout
                          className="w-4 h-4"
                          style={{ color: "#5f6368" }}
                        />
                        <span className="text-sm" style={{ color: "#202124" }}>
                          Diagramas
                        </span>
                      </div>
                    </label>

                    <label
                      className="flex items-center gap-2 p-2 border rounded-lg cursor-pointer hover:bg-gray-50 transition"
                      style={{ borderColor: "#e0e0e0" }}
                    >
                      <input
                        type="checkbox"
                        checked={formData.includeExamples}
                        onChange={(e) =>
                          handleChange("includeExamples", e.target.checked)
                        }
                        className="w-4 h-4 rounded"
                      />
                      <div className="flex items-center gap-1">
                        <Type
                          className="w-4 h-4"
                          style={{ color: "#5f6368" }}
                        />
                        <span className="text-sm" style={{ color: "#202124" }}>
                          Exemplos
                        </span>
                      </div>
                    </label>

                    <label
                      className="flex items-center gap-2 p-2 border rounded-lg cursor-pointer hover:bg-(--bg-accent) transition"
                      style={{ borderColor: "var(--border-color)" }}
                    >
                      <input
                        type="checkbox"
                        checked={formData.includeSummary}
                        onChange={(e) =>
                          handleChange("includeSummary", e.target.checked)
                        }
                        className="w-4 h-4 rounded"
                        style={{ accentColor: "var(--primary-color)" }}
                      />
                      <div className="flex items-center gap-1">
                        <Film
                          className="w-4 h-4"
                          style={{ color: "var(--text-tertiary)" }}
                        />
                        <span
                          className="text-sm"
                          style={{ color: "var(--text-primary)" }}
                        >
                          Resumo
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Instruções Personalizadas */}
                <div className="md:col-span-2">
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Instruções Personalizadas (Opcional)
                  </label>
                  <textarea
                    value={formData.customInstructions}
                    onChange={(e) =>
                      handleChange("customInstructions", e.target.value)
                    }
                    rows={3}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition bg-(--input-bg)"
                    style={{
                      borderColor: "var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                    placeholder="Ex: Foco em exemplos práticos, usar linguagem acessível, incluir atividades interativas..."
                  />
                </div>
              </div>

              {/* Botão Gerar */}
              <div className="flex justify-end">
                <button
                  onClick={handleGenerateSlides}
                  disabled={!formData.subject || !formData.topic}
                  className="flex items-center gap-3 px-6 py-3 rounded-xl text-white font-medium transition hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: getSlideColor() }}
                >
                  <Sparkles className="w-5 h-5" />
                  Gerar Apresentação com IA
                </button>
              </div>
            </div>
          )}

          {step === "loading" && (
            <div className="p-12 text-center">
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6"
                style={{ backgroundColor: getSlideBgColor() }}
              >
                <Presentation
                  className="w-8 h-8 animate-pulse"
                  style={{ color: getSlideColor() }}
                />
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                Criando seus slides...
              </h3>
              <p
                className="text-sm mb-6"
                style={{ color: "var(--text-tertiary)" }}
              >
                Nossa IA está criando uma apresentação personalizada para você
              </p>
              <div className="w-64 h-2 bg-(--bg-accent) rounded-full overflow-hidden mx-auto">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: "100%",
                    background: `linear-gradient(90deg, ${getSlideColor()} 0%, #4a8aff 50%, ${getSlideColor()} 100%)`,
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
            </div>
          )}

          {step === "result" && generatedSlides && (
            <div className="p-6">
              {/* Cabeçalho da Apresentação Gerada */}
              <div className="mb-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3"
                      style={{ backgroundColor: getSlideBgColor() }}
                    >
                      <CheckCircle
                        className="w-4 h-4"
                        style={{ color: getSlideColor() }}
                      />
                      <span
                        className="text-sm font-medium"
                        style={{ color: getSlideColor() }}
                      >
                        Apresentação Gerada com IA
                      </span>
                    </div>
                    <h3
                      className="text-2xl font-bold mb-2"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {generatedSlides.title}
                    </h3>
                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2">
                        <Palette
                          className="w-4 h-4"
                          style={{ color: "var(--text-tertiary)" }}
                        />
                        <span
                          className="text-sm"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {formData.slideStyle.charAt(0).toUpperCase() +
                            formData.slideStyle.slice(1)}{" "}
                          •{" "}
                          {formData.colorScheme.charAt(0).toUpperCase() +
                            formData.colorScheme.slice(1)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Layout
                          className="w-4 h-4"
                          style={{ color: "var(--text-tertiary)" }}
                        />
                        <span
                          className="text-sm"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {generatedSlides.slideCount} slides
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Eye
                          className="w-4 h-4"
                          style={{ color: "var(--text-tertiary)" }}
                        />
                        <span
                          className="text-sm"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          Público: {generatedSlides.audience}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pré-visualização dos Slides */}
                <div className="mb-8">
                  <h4
                    className="font-bold mb-4 flex items-center gap-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <Eye className="w-5 h-5" />
                    Pré-visualização
                  </h4>
                  <div className="flex gap-6">
                    {/* Visualização do Slide Atual */}
                    <div className="flex-1">
                      <div
                        className="rounded-xl border overflow-hidden shadow-lg"
                        style={{
                          borderColor: "var(--border-color)",
                          aspectRatio: "16/9",
                          backgroundColor: getSlideBgColor(),
                        }}
                      >
                        <div className="p-8 h-full flex flex-col">
                          <div
                            className="mb-4"
                            style={{ color: getSlideColor() }}
                          >
                            <h5 className="text-xl font-bold mb-2">
                              Slide {selectedSlide + 1}
                            </h5>
                            <p className="text-sm opacity-75">
                              {generatedSlides.slides[selectedSlide]?.type ===
                              "title"
                                ? "Slide de Título"
                                : "Slide de Conteúdo"}
                            </p>
                          </div>
                          <div className="flex-1 flex items-center justify-center">
                            <div className="text-center">
                              <h6
                                className="text-2xl font-bold mb-4"
                                style={{ color: getSlideColor() }}
                              >
                                {generatedSlides.slides[selectedSlide]?.title}
                              </h6>
                              <p
                                className="text-lg"
                                style={{ color: "var(--text-tertiary)" }}
                              >
                                {generatedSlides.slides[selectedSlide]?.content}
                              </p>
                            </div>
                          </div>
                          {generatedSlides.slides[selectedSlide]?.type ===
                            "image" && (
                            <div
                              className="mt-4 p-4 bg-(--bg-accent) rounded-lg border"
                              style={{ borderColor: getSlideColor() + "40" }}
                            >
                              <div className="flex items-center gap-2">
                                <Image
                                  className="w-4 h-4"
                                  style={{ color: getSlideColor() }}
                                />
                                <span
                                  className="text-sm"
                                  style={{ color: getSlideColor() }}
                                >
                                  Imagem sugerida aqui
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <div
                        className="mt-3 text-sm"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        <p>{generatedSlides.slides[selectedSlide]?.notes}</p>
                      </div>
                    </div>

                    {/* Miniaturas dos Slides */}
                    <div className="w-48">
                      <div
                        className="text-sm font-medium mb-3"
                        style={{ color: "var(--text-primary)" }}
                      >
                        Slides ({generatedSlides.slideCount})
                      </div>
                      <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                        {generatedSlides.slides.map(
                          (slide: any, index: number) => (
                            <button
                              key={slide.id}
                              onClick={() => setSelectedSlide(index)}
                              className={`w-full p-3 rounded-lg border text-left transition ${
                                selectedSlide === index
                                  ? "border-(--primary-color) bg-(--bg-accent)"
                                  : "border-(--border-color) hover:border-(--primary-color) bg-(--card-bg)"
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <div
                                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium"
                                  style={{
                                    backgroundColor:
                                      selectedSlide === index
                                        ? getSlideColor()
                                        : "var(--bg-accent)",
                                    color:
                                      selectedSlide === index
                                        ? "white"
                                        : "var(--text-tertiary)",
                                  }}
                                >
                                  {slide.id}
                                </div>
                                <span
                                  className="text-xs font-medium"
                                  style={{
                                    color:
                                      selectedSlide === index
                                        ? getSlideColor()
                                        : "var(--text-primary)",
                                  }}
                                >
                                  {slide.type === "title"
                                    ? "Título"
                                    : slide.type === "summary"
                                      ? "Resumo"
                                      : slide.type === "image"
                                        ? "Imagem"
                                        : "Conteúdo"}
                                </span>
                              </div>
                              <p
                                className="text-xs truncate"
                                style={{ color: "var(--text-tertiary)" }}
                              >
                                {slide.title}
                              </p>
                            </button>
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Estrutura da Apresentação */}
                <div className="mb-8">
                  <h4
                    className="font-bold mb-4 flex items-center gap-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <Layout className="w-5 h-5" />
                    Estrutura da Apresentação
                  </h4>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {generatedSlides.structure.map(
                      (section: any, index: number) => (
                        <div
                          key={index}
                          className="p-4 rounded-xl border"
                          style={{
                            borderColor: "var(--border-color)",
                            backgroundColor: "var(--bg-secondary)",
                          }}
                        >
                          <h5
                            className="font-bold mb-2"
                            style={{ color: getSlideColor() }}
                          >
                            {section.section}
                          </h5>
                          <div className="space-y-1">
                            <div className="flex justify-between">
                              <span
                                className="text-sm"
                                style={{ color: "var(--text-tertiary)" }}
                              >
                                Slides:
                              </span>
                              <span
                                className="text-sm font-medium"
                                style={{ color: "var(--text-primary)" }}
                              >
                                {section.slides}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span
                                className="text-sm"
                                style={{ color: "var(--text-tertiary)" }}
                              >
                                Tempo estimado:
                              </span>
                              <span
                                className="text-sm font-medium"
                                style={{ color: "var(--text-primary)" }}
                              >
                                {section.time}
                              </span>
                            </div>
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                </div>

                {/* Recursos e Dicas */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4
                      className="font-bold mb-3 flex items-center gap-2"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <Image className="w-5 h-5" />
                      Recursos Visuais Sugeridos
                    </h4>
                    <div className="space-y-2">
                      {generatedSlides.visualResources.map(
                        (resource: string, index: number) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 p-3 rounded-lg border"
                            style={{
                              borderColor: "var(--border-color)",
                              backgroundColor: "var(--bg-secondary)",
                            }}
                          >
                            <div
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: getSlideColor() }}
                            ></div>
                            <span style={{ color: "var(--text-primary)" }}>
                              {resource}
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>

                  <div>
                    <h4
                      className="font-bold mb-3 flex items-center gap-2"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <Settings className="w-5 h-5" />
                      Dicas de Apresentação
                    </h4>
                    <div className="space-y-2">
                      {generatedSlides.presentationTips.map(
                        (tip: string, index: number) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 p-3 rounded-lg border"
                            style={{
                              borderColor: "var(--border-color)",
                              backgroundColor: "var(--bg-secondary)",
                            }}
                          >
                            <div
                              className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                              style={{ backgroundColor: getSlideBgColor() }}
                            >
                              <span
                                className="text-xs font-medium"
                                style={{ color: getSlideColor() }}
                              >
                                {index + 1}
                              </span>
                            </div>
                            <span style={{ color: "var(--text-primary)" }}>
                              {tip}
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Ações */}
              <div
                className="border-t pt-6"
                style={{ borderColor: "var(--border-color)" }}
              >
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleSaveSlides}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                    style={{
                      backgroundColor: getSlideBgColor(),
                      color: getSlideColor(),
                    }}
                  >
                    <Save className="w-4 h-4" />
                    Salvar Apresentação
                  </button>

                  <button
                    onClick={handleCopyContent}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                    style={{
                      backgroundColor: "rgba(249, 171, 0, 0.1)",
                      color: "var(--warning-color)",
                    }}
                  >
                    <Copy className="w-4 h-4" />
                    Copiar Conteúdo
                  </button>

                  <div className="relative group">
                    <button
                      className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                      style={{
                        backgroundColor: "rgba(24, 128, 56, 0.1)",
                        color: "var(--success-color)",
                      }}
                    >
                      <Download className="w-4 h-4" />
                      Exportar
                    </button>
                    <div
                      className="absolute top-full left-0 mt-1 w-40 bg-(--card-bg) border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10"
                      style={{ borderColor: "var(--border-color)" }}
                    >
                      {generatedSlides.exportFormats.map((format: string) => (
                        <button
                          key={format}
                          onClick={() => handleDownloadSlides(format)}
                          className="w-full px-4 py-2 text-sm hover:bg-(--bg-accent) transition text-left"
                          style={{ color: "var(--text-primary)" }}
                        >
                          Download como {format}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleRegenerate}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md ml-auto"
                    style={{
                      backgroundColor: "rgba(217, 48, 37, 0.1)",
                      color: "var(--danger-color)",
                    }}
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
          style={{ borderColor: "var(--border-color)" }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: getSlideBgColor() }}
            >
              <Lightbulb
                className="w-4 h-4"
                style={{ color: getSlideColor() }}
              />
            </div>
            <span className="text-sm" style={{ color: "var(--text-tertiary)" }}>
              {step === "form"
                ? "Forneça detalhes específicos para obter os melhores resultados!"
                : step === "loading"
                  ? "Processando sua solicitação..."
                  : "Sua apresentação está pronta! Revise e faça ajustes se necessário."}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {step === "result" && (
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg font-medium transition hover:bg-(--bg-accent)"
                style={{ color: "var(--text-tertiary)" }}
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
