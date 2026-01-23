import React from "react";
import { Image as ImageIcon, Type } from "lucide-react";

// Tipos de dados para os slides
interface SlideData {
  id: number;
  title: string;
  content: string;
  type: "title" | "content" | "image" | "summary";
  notes?: string;
}

interface TemplateProps {
  slide: SlideData;
  primaryColor: string;
  bgColor: string;
}

// 1. Template de Título (Capa)
export const TitleSlideTemplate: React.FC<TemplateProps> = ({
  slide,
  primaryColor,
}) => (
  <div className="h-full flex flex-col items-center justify-center text-center p-12">
    <div
      className="w-20 h-1 rounded-full mb-8"
      style={{ backgroundColor: primaryColor }}
    ></div>
    <h1
      className="text-4xl md:text-5xl font-black mb-6 leading-tight"
      style={{ color: primaryColor }}
    >
      {slide.title}
    </h1>
    <p
      className="text-xl md:text-2xl opacity-80 max-w-2xl"
      style={{ color: "var(--text-tertiary)" }}
    >
      {slide.content}
    </p>
  </div>
);

// 2. Template de Conteúdo (Tópicos)
export const ContentSlideTemplate: React.FC<TemplateProps> = ({
  slide,
  primaryColor,
}) => {
  // Tenta quebrar o conteúdo em tópicos se houver quebras de linha ou hífens
  const points = slide.content.split("\n").filter((p) => p.trim() !== "");

  return (
    <div className="h-full flex flex-col p-10">
      <div
        className="flex items-center gap-4 mb-8 border-b pb-4"
        style={{ borderColor: `${primaryColor}20` }}
      >
        <div
          className="p-2 rounded-lg"
          style={{ backgroundColor: `${primaryColor}15` }}
        >
          <Type className="w-6 h-6" style={{ color: primaryColor }} />
        </div>
        <h2 className="text-3xl font-bold" style={{ color: primaryColor }}>
          {slide.title}
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        <ul className="space-y-4">
          {points.length > 0 ? (
            points.map((point, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-lg"
                style={{ color: "var(--text-primary)" }}
              >
                <div
                  className="mt-2 w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: primaryColor }}
                ></div>
                <span>{point.replace(/^[•\-\*]\s*/, "")}</span>
              </li>
            ))
          ) : (
            <li className="text-lg" style={{ color: "var(--text-primary)" }}>
              {slide.content}
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

// 3. Template de Imagem/Mídia
export const ImageSlideTemplate: React.FC<TemplateProps> = ({
  slide,
  primaryColor,
}) => (
  <div className="h-full flex flex-col p-10">
    <h2 className="text-2xl font-bold mb-6" style={{ color: primaryColor }}>
      {slide.title}
    </h2>
    <div className="flex-1 flex gap-8 items-center">
      <div
        className="flex-1 h-full rounded-2xl border-2 border-dashed flex flex-col items-center justify-center"
        style={{
          borderColor: `${primaryColor}30`,
          backgroundColor: `${primaryColor}05`,
        }}
      >
        <ImageIcon
          className="w-16 h-16 mb-4 opacity-20"
          style={{ color: primaryColor }}
        />
        <p
          className="text-sm font-medium opacity-40"
          style={{ color: primaryColor }}
        >
          Espaço para Imagem Sugerida
        </p>
      </div>
      <div className="flex-1">
        <p
          className="text-lg leading-relaxed"
          style={{ color: "var(--text-primary)" }}
        >
          {slide.content}
        </p>
      </div>
    </div>
  </div>
);

// 4. Template de Resumo/Conclusão
export const SummarySlideTemplate: React.FC<TemplateProps> = ({
  slide,
  primaryColor,
}) => (
  <div
    className="h-full flex flex-col p-10"
    style={{ backgroundColor: `${primaryColor}05` }}
  >
    <div className="text-center mb-10">
      <span
        className="px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
        style={{ backgroundColor: primaryColor, color: "white" }}
      >
        Resumo Final
      </span>
      <h2 className="text-3xl font-bold mt-4" style={{ color: primaryColor }}>
        {slide.title}
      </h2>
    </div>
    <div className="grid grid-cols-2 gap-6 flex-1">
      {slide.content
        .split("\n")
        .slice(0, 4)
        .map((point, i) => (
          <div
            key={i}
            className="p-6 rounded-xl border"
            style={{ borderColor: `${primaryColor}20` }}
          >
            <p className="text-base" style={{ color: "var(--text-primary)" }}>
              {point}
            </p>
          </div>
        ))}
    </div>
  </div>
);

// Componente Principal que decide qual template usar
export const SlideRenderer: React.FC<TemplateProps> = (props) => {
  const { type } = props.slide;

  switch (type) {
    case "title":
      return <TitleSlideTemplate {...props} />;
    case "image":
      return <ImageSlideTemplate {...props} />;
    case "summary":
      return <SummarySlideTemplate {...props} />;
    default:
      return <ContentSlideTemplate {...props} />;
  }
};
