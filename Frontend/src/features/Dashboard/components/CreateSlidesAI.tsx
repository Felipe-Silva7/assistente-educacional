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
  Circle,
  Square,
  Triangle,
  Star,
  Zap,
} from "lucide-react";

// Tipagens para os slides
interface Slide {
  id: number | string;
  title: string;
  content: string[] | string;
  type: "title" | "content" | "summary" | "image" | string;
  notes?: string;
  estimatedTime?: number;
}

interface SlideRendererProps {
  slide: Slide;
  primaryColor: string;
  bgColor: string;
  slideStyle: string;
}

// Componente de renderização de slides com estilos diferentes
const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  primaryColor,
  bgColor,
  slideStyle,
}) => {
  // Estilos específicos por tipo de apresentação
  const getStyleConfig = () => {
    switch (slideStyle) {
      case "modern":
        return {
          titleSize: "text-5xl",
          contentSize: "text-xl",
          spacing: "space-y-4",
          padding: "p-12",
          bulletIcon: <Zap className="w-5 h-5" />,
          gradient: true,
          shadow: true,
          borderRadius: "rounded-2xl",
          fontWeight: "font-black",
        };
      case "minimal":
        return {
          titleSize: "text-4xl",
          contentSize: "text-lg",
          spacing: "space-y-6",
          padding: "p-16",
          bulletIcon: <Circle className="w-3 h-3" />,
          gradient: false,
          shadow: false,
          borderRadius: "rounded-none",
          fontWeight: "font-light",
        };
      case "corporate":
        return {
          titleSize: "text-4xl",
          contentSize: "text-lg",
          spacing: "space-y-3",
          padding: "p-10",
          bulletIcon: <Square className="w-4 h-4 fill-current" />,
          gradient: false,
          shadow: false,
          borderRadius: "rounded-lg",
          fontWeight: "font-semibold",
        };
      case "educational":
        return {
          titleSize: "text-4xl",
          contentSize: "text-xl",
          spacing: "space-y-4",
          padding: "p-10",
          bulletIcon: <Star className="w-5 h-5" />,
          gradient: false,
          shadow: true,
          borderRadius: "rounded-xl",
          fontWeight: "font-bold",
        };
      case "creative":
        return {
          titleSize: "text-5xl",
          contentSize: "text-xl",
          spacing: "space-y-5",
          padding: "p-12",
          bulletIcon: <Triangle className="w-5 h-5 fill-current" />,
          gradient: true,
          shadow: true,
          borderRadius: "rounded-3xl",
          fontWeight: "font-extrabold",
        };
      default:
        return {
          titleSize: "text-4xl",
          contentSize: "text-lg",
          spacing: "space-y-4",
          padding: "p-10",
          bulletIcon: <Circle className="w-4 h-4" />,
          gradient: false,
          shadow: false,
          borderRadius: "rounded-lg",
          fontWeight: "font-bold",
        };
    }
  };

  const config = getStyleConfig();

  // Background especial para cada estilo
  const getBackground = () => {
    if (config.gradient && slideStyle === "modern") {
      return {
        background: `linear-gradient(135deg, ${bgColor} 0%, ${primaryColor}15 100%)`,
      };
    }
    if (config.gradient && slideStyle === "creative") {
      return {
        background: `radial-gradient(circle at top right, ${primaryColor}20 0%, ${bgColor} 60%)`,
      };
    }
    return { backgroundColor: bgColor };
  };

  // Decorações específicas por estilo
  const renderDecorations = () => {
    if (slideStyle === "modern") {
      return (
        <>
          <div
            className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20"
            style={{ backgroundColor: primaryColor }}
          />
          <div
            className="absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-10"
            style={{ backgroundColor: primaryColor }}
          />
        </>
      );
    }
    if (slideStyle === "creative") {
      return (
        <>
          <div className="absolute top-10 right-10">
            <div
              className="w-20 h-20 rotate-45"
              style={{
                backgroundColor: `${primaryColor}30`,
                borderRadius: "20%",
              }}
            />
          </div>
          <div className="absolute bottom-10 left-10">
            <div
              className="w-16 h-16 rounded-full"
              style={{ backgroundColor: `${primaryColor}20` }}
            />
          </div>
        </>
      );
    }
    if (slideStyle === "corporate") {
      return (
        <div
          className="absolute top-0 left-0 w-2 h-full"
          style={{ backgroundColor: primaryColor }}
        />
      );
    }
    if (slideStyle === "educational") {
      return (
        <div
          className="absolute top-0 left-0 right-0 h-2"
          style={{ backgroundColor: primaryColor }}
        />
      );
    }
    return null;
  };

  return (
    <div
      className={`w-full h-full ${config.padding} flex flex-col justify-center relative overflow-hidden`}
      style={getBackground()}
    >
      {renderDecorations()}

      {slide.type === "title" ? (
        <div
          className={`text-center relative z-10 ${slideStyle === "minimal" ? "border-t-4 border-b-4 py-8" : ""}`}
          style={slideStyle === "minimal" ? { borderColor: primaryColor } : {}}
        >
          <h1
            className={`${config.titleSize} ${config.fontWeight} mb-6`}
            style={{
              color: primaryColor,
              letterSpacing:
                slideStyle === "modern"
                  ? "-0.02em"
                  : slideStyle === "minimal"
                    ? "0.05em"
                    : "normal",
              textTransform: slideStyle === "corporate" ? "uppercase" : "none",
            }}
          >
            {slide.title}
          </h1>
          {slide.content && Array.isArray(slide.content) && (
            <ul className={`${config.contentSize} ${config.spacing}`}>
              {(slide.content as string[]).map((item: string, i: number) => (
                <li
                  key={i}
                  className="flex items-center justify-center gap-3"
                  style={{ color: "#202124" }}
                >
                  <span style={{ color: primaryColor }}>
                    {config.bulletIcon}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="relative z-10">
          <div
            className={
              slideStyle === "corporate"
                ? "flex items-center gap-4 mb-6"
                : "mb-6"
            }
          >
            {slideStyle === "corporate" && (
              <div
                className="w-12 h-12 flex items-center justify-center"
                style={{ backgroundColor: primaryColor }}
              >
                <Layout className="w-6 h-6 text-white" />
              </div>
            )}
            <h2
              className={`${config.titleSize} ${config.fontWeight}`}
              style={{
                color: primaryColor,
                letterSpacing:
                  slideStyle === "modern"
                    ? "-0.02em"
                    : slideStyle === "minimal"
                      ? "0.03em"
                      : "normal",
                textTransform:
                  slideStyle === "corporate" ? "uppercase" : "none",
              }}
            >
              {slide.title}
            </h2>
          </div>
          {slide.content && Array.isArray(slide.content) && (
            <ul className={config.spacing}>
              {(slide.content as string[]).map((item: string, i: number) => (
                <li
                  key={i}
                  className={`flex items-start gap-4 ${config.contentSize} ${
                    slideStyle === "minimal"
                      ? "pl-0"
                      : slideStyle === "corporate"
                        ? "pl-8"
                        : "pl-2"
                  }`}
                >
                  <span
                    className="mt-1 shrink-0"
                    style={{ color: primaryColor }}
                  >
                    {config.bulletIcon}
                  </span>
                  <span
                    className={
                      slideStyle === "minimal"
                        ? "font-light"
                        : slideStyle === "corporate"
                          ? "font-medium"
                          : ""
                    }
                    style={{ color: "#202124" }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

interface CreateSlidesAIProps {
  onClose?: () => void;
  onSave?: (slides: any) => void;
  initialData?: {
    title?: string;
    topic?: string;
    subject?: string;
    audience?: string;
  };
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
  initialData,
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
    {
      value: "modern",
      label: "Moderno",
      icon: Sparkles,
      color: "#1967d2",
      description: "Gradientes, sombras e tipografia ousada",
    },
    {
      value: "minimal",
      label: "Minimalista",
      icon: Layout,
      color: "#5f6368",
      description: "Clean, espaços brancos e tipografia leve",
    },
    {
      value: "corporate",
      label: "Corporativo",
      icon: Settings,
      color: "#188038",
      description: "Profissional com barras laterais e estrutura",
    },
    {
      value: "educational",
      label: "Educacional",
      icon: Presentation,
      color: "#9334e6",
      description: "Colorido, didático com ícones e barras",
    },
    {
      value: "creative",
      label: "Criativo",
      icon: Wand2,
      color: "#f9ab00",
      description: "Formas geométricas e layouts dinâmicos",
    },
  ];

  const colorSchemeOptions = [
    { value: "blue", label: "Azul", color: "#1967d2", bgColor: "#e8f0fe" },
    { value: "green", label: "Verde", color: "#188038", bgColor: "#e6f4ea" },
    { value: "purple", label: "Roxo", color: "#9334e6", bgColor: "#f3e8ff" },
    { value: "red", label: "Vermelho", color: "#d93025", bgColor: "#fce8e6" },
    { value: "dark", label: "Escuro", color: "#202124", bgColor: "#f1f3f4" },
  ];

  const exportFormats = ["PDF", "PPTX", "Google Slides"];

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  React.useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({
        ...prev,
        ...initialData,
      }));
    }
  }, [initialData]);

  const handleGenerateSlides = async () => {
    setStep("loading");

    try {
      const response = await fetch(
        "http://localhost:5678/webhook-test/11d239d1-88ab-47d7-af7c-316f4e863405",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: formData.title,
            subject: formData.subject,
            topic: formData.topic,
            audience: formData.audience,
            slideStyle: formData.slideStyle,
            colorScheme: formData.colorScheme,
            slideCount: formData.slideCount,
            includeImages: formData.includeImages,
            includeDiagrams: formData.includeDiagrams,
            includeExamples: formData.includeExamples,
            includeSummary: formData.includeSummary,
            customInstructions: formData.customInstructions,
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Erro ao gerar slides");
      }

      const result = await response.json();

      if (result.success && result.data && result.data.apresentacao) {
        const apiData = result.data.apresentacao;

        const mappedSlides = {
          id: Date.now().toString(),
          title: apiData.titulo || formData.title,
          subject: formData.subject,
          topic: formData.topic,
          audience: formData.audience,
          slideStyle: formData.slideStyle,
          colorScheme: formData.colorScheme,
          slideCount: apiData.slides?.length || parseInt(formData.slideCount),

          slides: apiData.slides.map((slide: any, index: number) => ({
            id: index + 1,
            title: slide.titulo || `Slide ${index + 1}`,
            content: slide.conteudo || "",
            type: slide.tipo || (index === 0 ? "title" : "content"),
            notes: slide.notas || "",
            estimatedTime: slide.tempo_estimado || 3,
          })),

          structure: apiData.estrutura || [],
          visualResources: apiData.recursos_visuais || [],
          interactiveElements: apiData.elementos_interativos || [],
          presentationTips: apiData.dicas_apresentacao || [],
          createdAt: new Date().toISOString(),
          aiGenerated: true,
        };

        setGeneratedSlides(mappedSlides);
        setStep("result");
      } else {
        throw new Error("Estrutura de dados inválida retornada pela API");
      }
    } catch (error) {
      console.error("Erro:", error);
      alert("Ocorreu um erro ao gerar os slides. Por favor, tente novamente.");
      setStep("form");
    }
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
          `Slide ${slide.id}: ${slide.title}\n${Array.isArray(slide.content) ? slide.content.join("\n") : slide.content}\n---`,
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
    const colors = {
      blue: "#1967d2",
      green: "#188038",
      purple: "#9334e6",
      red: "#d93025",
      dark: "#202124",
    };
    return colors[formData.colorScheme] || "#1967d2";
  };

  const getSlideBgColor = () => {
    const bgColors = {
      blue: "#e8f0fe",
      green: "#e6f4ea",
      purple: "#f3e8ff",
      red: "#fce8e6",
      dark: "#f1f3f4",
    };
    return bgColors[formData.colorScheme] || "#e8f0fe";
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-(--card-bg) rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden border border-(--border-color)">
        {/* Header */}
        <div className="p-6 border-b border-(--border-color) flex items-center justify-between">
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
              <h2 className="text-2xl font-bold text-(--text-primary)">
                Criar Slides com IA
              </h2>
              <p className="text-sm text-(--text-tertiary)">
                Apresentações profissionais em minutos
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-(--bg-accent) rounded-lg transition"
          >
            <X className="w-5 h-5 text-(--text-tertiary)" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          {step === "form" && (
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Título e Matéria */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-(--text-secondary)">
                    Título da Apresentação *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    className="w-full p-3 border border-(--border-color) rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-(--input-bg) text-(--text-primary)"
                    placeholder="Ex: Introdução à Álgebra"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-(--text-secondary)">
                    Matéria/Área *
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    className="w-full p-3 border border-(--border-color) rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-(--input-bg) text-(--text-primary)"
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
                  <label className="block text-sm font-medium mb-2 text-(--text-secondary)">
                    Tópico Principal *
                  </label>
                  <input
                    type="text"
                    value={formData.topic}
                    onChange={(e) => handleChange("topic", e.target.value)}
                    className="w-full p-3 border border-(--border-color) rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-(--input-bg) text-(--text-primary)"
                    placeholder="Ex: Equações de 1º grau, Fotossíntese..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-(--text-secondary)">
                    Público-alvo *
                  </label>
                  <select
                    value={formData.audience}
                    onChange={(e) => handleChange("audience", e.target.value)}
                    className="w-full p-3 border border-(--border-color) rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-(--input-bg) text-(--text-primary)"
                  >
                    {audienceOptions.map((audience) => (
                      <option key={audience} value={audience}>
                        {audience}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Estilo dos Slides - MELHORADO */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-3 text-(--text-secondary)">
                    Estilo dos Slides *
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {slideStyleOptions.map((style) => {
                      const Icon = style.icon;
                      return (
                        <button
                          key={style.value}
                          type="button"
                          onClick={() =>
                            handleChange("slideStyle", style.value)
                          }
                          className={`p-5 rounded-xl border-2 transition flex flex-col items-center gap-3 relative overflow-hidden group ${
                            formData.slideStyle === style.value
                              ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-lg scale-105"
                              : "border-(--border-color) hover:border-blue-300 bg-(--card-bg) hover:shadow-md"
                          }`}
                        >
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 ${
                              formData.slideStyle === style.value
                                ? "shadow-md"
                                : ""
                            }`}
                            style={{
                              backgroundColor:
                                formData.slideStyle === style.value
                                  ? style.color
                                  : `${style.color}20`,
                            }}
                          >
                            <Icon
                              className="w-6 h-6"
                              style={{
                                color:
                                  formData.slideStyle === style.value
                                    ? "white"
                                    : style.color,
                              }}
                            />
                          </div>
                          <div className="text-center">
                            <span
                              className="text-sm font-bold block mb-1"
                              style={{
                                color:
                                  formData.slideStyle === style.value
                                    ? style.color
                                    : "var(--text-primary)",
                              }}
                            >
                              {style.label}
                            </span>
                            <span className="text-xs text-(--text-tertiary) leading-tight">
                              {style.description}
                            </span>
                          </div>
                          {formData.slideStyle === style.value && (
                            <div className="absolute top-2 right-2">
                              <CheckCircle
                                className="w-5 h-5"
                                style={{ color: style.color }}
                              />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Esquema de Cores */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2 text-(--text-secondary)">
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
                            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                            : "border-(--border-color) hover:border-blue-500 bg-(--card-bg)"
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
                                ? "#1967d2"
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
                  <label className="block text-sm font-medium mb-2 text-(--text-secondary)">
                    Número de Slides *
                  </label>
                  <select
                    value={formData.slideCount}
                    onChange={(e) => handleChange("slideCount", e.target.value)}
                    className="w-full p-3 border border-(--border-color) rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-(--input-bg) text-(--text-primary)"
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
                  <label className="block text-sm font-medium mb-2 text-(--text-secondary)">
                    Elementos Incluídos
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      {
                        key: "includeImages" as const,
                        icon: Image,
                        label: "Imagens",
                      },
                      {
                        key: "includeDiagrams" as const,
                        icon: Layout,
                        label: "Diagramas",
                      },
                      {
                        key: "includeExamples" as const,
                        icon: Type,
                        label: "Exemplos",
                      },
                      {
                        key: "includeSummary" as const,
                        icon: Film,
                        label: "Resumo",
                      },
                    ].map(({ key, icon: Icon, label }) => (
                      <label
                        key={key}
                        className="flex items-center gap-2 p-2 border border-(--border-color) rounded-lg cursor-pointer hover:bg-(--bg-accent) transition"
                      >
                        <input
                          type="checkbox"
                          checked={formData[key]}
                          onChange={(e) => handleChange(key, e.target.checked)}
                          className="w-4 h-4 rounded accent-blue-500"
                        />
                        <div className="flex items-center gap-1">
                          <Icon className="w-4 h-4 text-(--text-secondary)" />
                          <span className="text-sm text-(--text-primary)">
                            {label}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Instruções Personalizadas */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2 text-(--text-secondary)">
                    Instruções Personalizadas (Opcional)
                  </label>
                  <textarea
                    value={formData.customInstructions}
                    onChange={(e) =>
                      handleChange("customInstructions", e.target.value)
                    }
                    rows={3}
                    className="w-full p-3 border border-(--border-color) rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-(--input-bg) text-(--text-primary)"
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
              <h3 className="text-xl font-bold mb-3 text-(--text-primary)">
                Criando seus slides...
              </h3>
              <p className="text-sm mb-6 text-(--text-tertiary)">
                Nossa IA está criando uma apresentação personalizada para você
              </p>
              <div className="w-64 h-2 bg-(--bg-secondary) rounded-full overflow-hidden mx-auto">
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
                    <h3 className="text-2xl font-bold mb-2 text-(--text-primary)">
                      {generatedSlides.title}
                    </h3>
                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2">
                        <Palette className="w-4 h-4 text-(--text-tertiary)" />
                        <span className="text-sm text-(--text-tertiary)">
                          {formData.slideStyle.charAt(0).toUpperCase() +
                            formData.slideStyle.slice(1)}{" "}
                          •{" "}
                          {formData.colorScheme.charAt(0).toUpperCase() +
                            formData.colorScheme.slice(1)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Layout className="w-4 h-4 text-(--text-tertiary)" />
                        <span className="text-sm text-(--text-tertiary)">
                          {generatedSlides.slideCount} slides
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-(--text-tertiary)" />
                        <span className="text-sm text-(--text-tertiary)">
                          Público: {generatedSlides.audience}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pré-visualização dos Slides */}
                <div className="mb-8">
                  <h4 className="font-bold mb-4 flex items-center gap-2 text-(--text-primary)">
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
                        <SlideRenderer
                          slide={generatedSlides.slides[selectedSlide]}
                          primaryColor={getSlideColor()}
                          bgColor={getSlideBgColor()}
                          slideStyle={formData.slideStyle}
                        />
                      </div>
                      <div className="mt-3 text-sm text-(--text-tertiary)">
                        <p>{generatedSlides.slides[selectedSlide]?.notes}</p>
                      </div>
                    </div>

                    {/* Miniaturas dos Slides */}
                    <div className="w-48">
                      <div className="text-sm font-medium mb-3 text-(--text-secondary)">
                        Slides ({generatedSlides?.slides?.length || 0})
                      </div>
                      <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                        {generatedSlides?.slides?.map(
                          (slide: any, index: number) => (
                            <button
                              key={slide.id}
                              onClick={() => setSelectedSlide(index)}
                              className={`w-full p-3 rounded-lg border text-left transition ${
                                selectedSlide === index
                                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                                  : "border-(--border-color) hover:border-blue-500 bg-(--card-bg)"
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <div
                                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium"
                                  style={{
                                    backgroundColor:
                                      selectedSlide === index
                                        ? getSlideColor()
                                        : "var(--bg-secondary)",
                                    color:
                                      selectedSlide === index
                                        ? "white"
                                        : "var(--text-secondary)",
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
                              <p className="text-xs truncate text-(--text-tertiary)">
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
                {generatedSlides?.structure?.length > 0 && (
                  <div className="mb-8">
                    <h4 className="font-bold mb-4 flex items-center gap-2 text-(--text-primary)">
                      <Layout className="w-5 h-5" />
                      Estrutura da Apresentação
                    </h4>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {generatedSlides.structure.map(
                        (section: any, index: number) => (
                          <div
                            key={index}
                            className="p-4 rounded-xl border border-(--border-color) bg-(--bg-accent)"
                          >
                            <h5
                              className="font-bold mb-2"
                              style={{ color: getSlideColor() }}
                            >
                              {section.section}
                            </h5>
                            <div className="space-y-1">
                              <div className="flex justify-between">
                                <span className="text-sm text-(--text-tertiary)">
                                  Slides:
                                </span>
                                <span className="text-sm font-medium text-(--text-secondary)">
                                  {section.slides}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-(--text-tertiary)">
                                  Tempo estimado:
                                </span>
                                <span className="text-sm font-medium text-(--text-secondary)">
                                  {section.time}
                                </span>
                              </div>
                            </div>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                )}

                {/* Recursos e Dicas */}
                <div className="grid md:grid-cols-2 gap-6">
                  {generatedSlides?.visualResources?.length > 0 && (
                    <div>
                      <h4 className="font-bold mb-3 flex items-center gap-2 text-(--text-primary)">
                        <Image className="w-5 h-5" />
                        Recursos Visuais Sugeridos
                      </h4>
                      <div className="space-y-2">
                        {generatedSlides.visualResources.map(
                          (resource: string, index: number) => (
                            <div
                              key={index}
                              className="flex items-center gap-3 p-3 rounded-lg border border-(--border-color) bg-(--bg-accent)"
                            >
                              <div
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: getSlideColor() }}
                              ></div>
                              <span className="text-(--text-secondary)">
                                {resource}
                              </span>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  )}

                  {generatedSlides?.presentationTips?.length > 0 && (
                    <div>
                      <h4 className="font-bold mb-3 flex items-center gap-2 text-(--text-primary)">
                        <Lightbulb className="w-5 h-5" />
                        Dicas de Apresentação
                      </h4>
                      <div className="space-y-2">
                        {generatedSlides.presentationTips.map(
                          (tip: string, index: number) => (
                            <div
                              key={index}
                              className="flex items-center gap-3 p-3 rounded-lg border border-(--border-color) bg-(--bg-accent)"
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
                              <span className="text-(--text-secondary)">
                                {tip}
                              </span>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Ações */}
              <div className="border-t border-(--border-color) pt-6">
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
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400"
                  >
                    <Copy className="w-4 h-4" />
                    Copiar Conteúdo
                  </button>

                  <div className="relative group">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                      <Download className="w-4 h-4" />
                      Exportar
                    </button>
                    <div className="absolute top-full left-0 mt-1 w-40 bg-(--card-bg) border border-(--border-color) rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                      {exportFormats.map((format: string) => (
                        <button
                          key={format}
                          onClick={() => handleDownloadSlides(format)}
                          className="w-full px-4 py-2 text-sm hover:bg-(--bg-accent) transition text-left text-(--text-primary)"
                        >
                          Download como {format}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleRegenerate}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md ml-auto bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400"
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
        <div className="p-4 border-t border-(--border-color) flex justify-between items-center">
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
            <span className="text-sm text-(--text-tertiary)">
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
                className="px-4 py-2 rounded-lg font-medium transition hover:bg-(--bg-accent) text-(--text-secondary)"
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
