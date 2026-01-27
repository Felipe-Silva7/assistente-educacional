// Tipos para os templates de slides
export type SlideStyle = "modern" | "minimal" | "colorful" | "professional" | "gradient";

export interface TemplateConfig {
  padding: string;
  titleSize: string;
  fontWeight: string;
  titleBorder: boolean;
  renderBackground: (bgColor: string, primaryColor: string) => React.CSSProperties;
  renderDecorations: (primaryColor: string) => React.ReactNode;
}

// Opções de estilo de slides
export const SLIDE_STYLE_OPTIONS: { value: SlideStyle; label: string }[] = [
  { value: "modern", label: "Moderno" },
  { value: "minimal", label: "Minimalista" },
  { value: "colorful", label: "Colorido" },
  { value: "professional", label: "Profissional" },
  { value: "gradient", label: "Gradiente" },
];

// Opções de esquema de cores
export const COLOR_SCHEME_OPTIONS: { value: string; label: string; colors: string[] }[] = [
  { value: "blue", label: "Azul", colors: ["#1967d2", "#4285f4"] },
  { value: "red", label: "Vermelho", colors: ["#d93025", "#ea4335"] },
  { value: "green", label: "Verde", colors: ["#188038", "#34a853"] },
  { value: "yellow", label: "Amarelo", colors: ["#f9ab00", "#fbbc04"] },
  { value: "purple", label: "Roxo", colors: ["#9c27b0", "#e91e63"] },
];

// Templates de slides com configurações visuais
export const SlideTemplates: Record<SlideStyle, TemplateConfig> = {
  modern: {
    padding: "p-8",
    titleSize: "text-4xl md:text-5xl",
    fontWeight: "font-bold",
    titleBorder: true,
    renderBackground: (bgColor: string) => ({
      backgroundColor: bgColor,
    }),
    renderDecorations: (primaryColor: string) => (
      <>
        <div className="absolute top-4 right-4 w-16 h-16 rounded-full opacity-10" style={{ backgroundColor: primaryColor }} />
        <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full opacity-10" style={{ backgroundColor: primaryColor }} />
      </>
    ),
  },
  minimal: {
    padding: "p-12",
    titleSize: "text-3xl md:text-4xl",
    fontWeight: "font-light",
    titleBorder: false,
    renderBackground: (bgColor: string) => ({
      backgroundColor: bgColor,
    }),
    renderDecorations: () => null,
  },
  colorful: {
    padding: "p-8",
    titleSize: "text-4xl md:text-6xl",
    fontWeight: "font-extrabold",
    titleBorder: false,
    renderBackground: (bgColor: string, primaryColor: string) => ({
      background: `linear-gradient(135deg, ${bgColor} 0%, ${primaryColor} 100%)`,
    }),
    renderDecorations: (primaryColor: string) => (
      <>
        <div className="absolute top-0 left-0 w-full h-2" style={{ backgroundColor: primaryColor }} />
        <div className="absolute bottom-0 right-0 w-2 h-full" style={{ backgroundColor: primaryColor }} />
      </>
    ),
  },
  professional: {
    padding: "p-10",
    titleSize: "text-3xl md:text-4xl",
    fontWeight: "font-semibold",
    titleBorder: true,
    renderBackground: (bgColor: string) => ({
      backgroundColor: bgColor,
      boxShadow: "inset 0 0 0 2px rgba(0,0,0,0.1)",
    }),
    renderDecorations: (primaryColor: string) => (
      <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: primaryColor }} />
    ),
  },
  gradient: {
    padding: "p-8",
    titleSize: "text-4xl md:text-5xl",
    fontWeight: "font-bold",
    titleBorder: false,
    renderBackground: (bgColor: string, primaryColor: string) => ({
      background: `linear-gradient(45deg, ${bgColor}, ${primaryColor})`,
    }),
    renderDecorations: () => (
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/10" />
    ),
  },
};