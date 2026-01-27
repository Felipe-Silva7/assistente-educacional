/**
 * Componente SlidePreviewSection - Pré-visualização do slide atual
 */

import React from "react";
import { GeneratedSlides, SlideStyle, ColorScheme } from "../types";
import { SlideRenderer } from "../SlideTemplates/SlideRenderer";
import { getSlideColor, getSlideBgColor } from "../utils";

interface SlidePreviewSectionProps {
  generatedSlides: GeneratedSlides;
  selectedSlide: number;
  slideStyle: SlideStyle;
  colorScheme: ColorScheme;
}

export const SlidePreviewSection: React.FC<SlidePreviewSectionProps> = ({
  generatedSlides,
  selectedSlide,
  slideStyle,
  colorScheme,
}) => {
  const primaryColor = getSlideColor(colorScheme);
  const bgColor = getSlideBgColor(colorScheme);

  return (
    <div className="flex-1">
      <div
        className="rounded-xl border overflow-hidden shadow-lg"
        style={{
          borderColor: "var(--border-color)",
          aspectRatio: "16/9",
          backgroundColor: bgColor,
        }}
      >
        <SlideRenderer
          slide={generatedSlides.slides[selectedSlide]}
          primaryColor={primaryColor}
          bgColor={bgColor}
          slideStyle={slideStyle}
        />
      </div>
      <div className="mt-3 text-sm text-(--text-tertiary)">
        <p>{generatedSlides.slides[selectedSlide]?.notes}</p>
      </div>
    </div>
  );
};
