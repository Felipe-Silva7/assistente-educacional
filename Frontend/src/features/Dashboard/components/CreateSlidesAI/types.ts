/**
 * Tipos e interfaces para CreateSlidesAI
 */

import { SlideStyle } from "./SlideTemplates";

export interface Slide {
  id: number | string;
  title: string;
  content: string[] | string;
  type: "title" | "content" | "summary" | "image" | string;
  notes?: string;
  estimatedTime?: number;
}

export interface SlideRendererProps {
  slide: Slide;
  primaryColor: string;
  bgColor: string;
  slideStyle: SlideStyle;
}

export interface GeneratedSlides {
  id: string;
  title: string;
  subject: string;
  topic: string;
  audience: string;
  slideStyle: SlideStyle;
  colorScheme: ColorScheme;
  slideCount: number;
  slides: Slide[];
  structure?: StructureSection[];
  visualResources?: string[];
  interactiveElements?: string[];
  presentationTips?: string[];
  createdAt: string;
  aiGenerated: boolean;
}

export interface StructureSection {
  section: string;
  slides: number;
  time: string;
}

export type ColorScheme = "blue" | "green" | "purple" | "red" | "dark";
export type SlideCount = "10" | "15" | "20" | "25" | "30";

export interface FormData {
  title: string;
  subject: string;
  topic: string;
  audience: string;
  slideStyle: SlideStyle;
  colorScheme: ColorScheme;
  slideCount: SlideCount;
  includeImages: boolean;
  includeDiagrams: boolean;
  includeExamples: boolean;
  includeSummary: boolean;
  customInstructions: string;
}

export interface CreateSlidesAIProps {
  onClose?: () => void;
  onSave?: (slides: GeneratedSlides) => void;
  initialData?: Partial<FormData>;
  classes?: string[];
  subjects?: string[];
  isOpen?: boolean;
}

export type SlidesStep = "form" | "loading" | "result" | "saved";
