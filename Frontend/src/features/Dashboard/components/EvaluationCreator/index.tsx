import { useState, useEffect } from "react";
import { useAuth } from "@/app/AuthContext";
import { useSchoolProfile } from "@/app/SchoolProfileContext";

// Hooks
import { useEvaluationForm } from "./hooks/useEvaluationForm";
import { useUserData } from "./hooks/useUserData";
import { useClassesData } from "./hooks/useClassesData";

// Types & Constants
import type { Step } from "./types";
import { EVALUATION_TYPES, INITIAL_FORM_DATA } from "./constants";
import { validateFormData } from "./utils";

// API
import { generateProvaWithAI } from "./api";

// PDF
import { injectPrintStyles } from "./pdf/PDFStyles";
import { downloadProvaAsPDF } from "./pdf/PDFRenderer";

// Layouts
import { ModalLayout } from "./layout/ModalLayout";
import { ModalHeader } from "./layout/ModalHeader";

// Steps
import { FormStep } from "./steps/FormStep";
import { PreviewStep } from "./steps/PreviewStep";

interface EvaluationCreatorProps {
  onClose: () => void;
}

export default function EvaluationCreator({ onClose }: EvaluationCreatorProps) {
  const { token, user } = useAuth();
  const { activeProfile } = useSchoolProfile();

  // Hooks
  const { formData, setFormData, updateField } = useEvaluationForm();
  const { userData, loading: loadingUser } = useUserData(token);
  const { classes, loading: loadingClasses } = useClassesData(
    token,
    activeProfile?.id,
  );

  // State
  const [step, setStep] = useState<Step>("form");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<any>(null);
  const [error, setError] = useState("");

  // Detectar tema
  const isDarkMode =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark =
    document.documentElement.classList.contains("dark") || isDarkMode;

  // Injetar estilos de print
  useEffect(() => {
    return injectPrintStyles();
  }, []);

  // Sincronizar dados do contexto com o formulário
  useEffect(() => {
    const professorName = user?.full_name || userData?.full_name || "";
    const schoolName = activeProfile?.name || activeProfile?.institution || "";

    if (professorName || schoolName) {
      setFormData((prev) => ({
        ...prev,
        professorName,
        schoolName,
      }));
    }
  }, [user, userData, activeProfile, setFormData]);

  // Auto-preencher disciplina quando turma for selecionada
  useEffect(() => {
    if (formData.class && classes.length > 0) {
      const selectedClass = classes.find((c) => c.id === formData.class);
      if (selectedClass?.subject) {
        updateField("subject", selectedClass.subject);
      }
    }
  }, [formData.class, classes, updateField]);

  // Gerar prova com IA
  const handleGenerateWithAI = async () => {
    if (!validateFormData(formData)) {
      setError("Preencha disciplina, turma e título antes de gerar com IA");
      return;
    }

    setIsGenerating(true);
    setError("");

    try {
      const content = await generateProvaWithAI(formData);
      setGeneratedContent(content);
      setStep("preview");
    } catch (err: any) {
      setError(err.message || "Erro ao conectar com o servidor");
      console.error("Erro na geração:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Download PDF
  const handleDownloadPDF = () => {
    downloadProvaAsPDF(formData, generatedContent, userData);
  };

  // Renderizar conteúdo
  const renderContent = () => {
    if (step === "form") {
      return (
        <FormStep
          isDark={isDark}
          formData={formData}
          onFormChange={updateField}
          userData={userData}
          loadingUser={loadingUser}
          classes={classes}
          loadingClasses={loadingClasses}
          activeProfile={activeProfile}
          evaluationTypes={EVALUATION_TYPES}
          isGenerating={isGenerating}
          error={error}
          onGenerate={handleGenerateWithAI}
        />
      );
    }

    if (step === "preview" && generatedContent) {
      return (
        <PreviewStep
          formData={formData}
          generatedContent={generatedContent}
          userData={userData}
          evaluationTypes={EVALUATION_TYPES}
        />
      );
    }

    return null;
  };

  return (
    <ModalLayout
      isDark={isDark}
      header={
        <ModalHeader
          isDark={isDark}
          step={step}
          onStepChange={setStep}
          onDownloadPDF={handleDownloadPDF}
          onClose={onClose}
        />
      }
      content={renderContent()}
      onBackdropClick={onClose}
    />
  );
}
