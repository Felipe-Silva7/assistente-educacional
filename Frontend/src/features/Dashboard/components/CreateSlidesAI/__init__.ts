/**
 * Índice central de exports do CreateSlidesAI
 */

// Componente principal
export { default as CreateSlidesAI } from "./index";

// Tipos
export * from "./types";

// Constants
export * from "./constants";

// Utils
export {
  getSlideColor,
  getSlideBgColor,
  normalizeN8nResponse,
  validateFormData,
  formatSlideContent,
} from "./utils";

// API
export {
  generateSlides,
  savePresentationToStorage,
  loadPresentationsFromStorage,
  deletePresentationFromStorage,
} from "./api";

// Hooks
export { useSlidesForm } from "./hooks/useSlidesForm";
export { useSlidesStorage } from "./hooks/useSlidesStorage";

// Templates
export { SlideRenderer } from "./SlideTemplates/SlideRenderer";
export {
  SLIDE_STYLE_OPTIONS,
  COLOR_SCHEME_OPTIONS,
  SlideTemplates,
  type SlideStyle,
  type TemplateConfig,
  type SlideStyleOption,
  type ColorSchemeOption,
} from "./SlideTemplates";

// Steps
export { FormStep } from "./steps/FormStep";
export { LoadingStep } from "./steps/LoadingStep";
export { ResultStep } from "./steps/ResultStep";
export { SavedStep } from "./steps/SavedStep";

// Sections
export { default as BasicInfoSection } from "./sections/BasicInfoSection";
export { default as SlideStyleSection } from "./sections/SlideStyleSection";
export { default as ColorSchemeSection } from "./sections/ColorSchemeSection";
export { default as SlideOptionsSection } from "./sections/SlideOptionsSection";
export { default as CustomInstructionsSection } from "./sections/CustomInstructionsSection";

// Result
export { HeaderSection } from "./result/HeaderSection";
export { SlidePreviewSection } from "./result/SlidePreviewSection";
export { SlideThumbnails } from "./result/SlideThumbnails";
export { StructureSection } from "./result/StructureSection";
export { ResourcesSection } from "./result/ResourcesSection";
export { TipsSection } from "./result/TipsSection";
export { ActionButtons } from "./result/ActionButtons";

// Common components
export { ModalLayout, LoadingSpinner, IconButton } from "../common";
