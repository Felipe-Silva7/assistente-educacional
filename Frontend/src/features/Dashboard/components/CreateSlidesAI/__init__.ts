export { default as CreateSlidesAI } from "./index";

export * from "./types";

export * from "./constants";

export {
  getSlideColor,
  getSlideBgColor,
  normalizeN8nResponse,
  validateFormData,
  formatSlideContent,
} from "./utils";

export {
  generateSlides,
  savePresentationToStorage,
  loadPresentationsFromStorage,
  deletePresentationFromStorage,
} from "./api";

export { useSlidesForm } from "./hooks/useSlidesForm";
export { useSlidesStorage } from "./hooks/useSlidesStorage";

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

export { FormStep } from "./steps/FormStep";
export { LoadingStep } from "./steps/LoadingStep";
export { ResultStep } from "./steps/ResultStep";
export { SavedStep } from "./steps/SavedStep";

export { default as BasicInfoSection } from "./sections/BasicInfoSection";
export { default as SlideStyleSection } from "./sections/SlideStyleSection";
export { default as ColorSchemeSection } from "./sections/ColorSchemeSection";
export { default as SlideOptionsSection } from "./sections/SlideOptionsSection";
export { default as CustomInstructionsSection } from "./sections/CustomInstructionsSection";

export { HeaderSection } from "./result/HeaderSection";
export { SlidePreviewSection } from "./result/SlidePreviewSection";
export { SlideThumbnails } from "./result/SlideThumbnails";
export { StructureSection } from "./result/StructureSection";
export { ResourcesSection } from "./result/ResourcesSection";
export { TipsSection } from "./result/TipsSection";
export { ActionButtons } from "./result/ActionButtons";

export { ModalLayout, LoadingSpinner, IconButton } from "../common";
