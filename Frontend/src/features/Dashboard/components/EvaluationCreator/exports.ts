export { default } from "./index";

export type {
  Step,
  UserData,
  FormData,
  EvaluationType,
  EvaluationType_Option,
  GeneratedContent,
  ModalContextType,
} from "./types";

export {
  EVALUATION_TYPES,
  INITIAL_FORM_DATA,
  N8N_WEBHOOK_URL,
} from "./constants";

export { formatDate, getEvaluationTypeLabel, validateFormData } from "./utils";

export { useEvaluationForm } from "./hooks/useEvaluationForm";
export { useUserData } from "./hooks/useUserData";
export { useClassesData } from "./hooks/useClassesData";

export { injectPrintStyles } from "./pdf/PDFStyles";
export { generateProvaHTML } from "./pdf/PDFGenerator";
export { downloadProvaAsPDF, printProva } from "./pdf/PDFRenderer";

export { fetchUserData, generateProvaWithAI } from "./api";

export { ModalHeader } from "./layout/ModalHeader";
export { ModalLayout } from "./layout/ModalLayout";
export { FormStep } from "./steps/FormStep";
export { PreviewStep } from "./steps/PreviewStep";
export { SchoolInfoSection } from "./sections/SchoolInfoSection";
export { ClassSection } from "./sections/ClassSection";
export { EvaluationInfoSection } from "./sections/EvaluationInfoSection";
export { EvaluationTypeSection } from "./sections/EvaluationTypeSection";
export { ActionsSection } from "./sections/ActionsSection";
export { QuestionsDistributionSection } from "./sections/QuestionsDistributionSection";
