/**
 * Componente CreateLessonAI - Componente principal para geração de planos de aula com IA
 */

import React, { useState, useCallback } from "react";
import { X } from "lucide-react";
import { useLessonForm } from "./hooks/useLessonForm";
import { generateLesson } from "./api";
import { MESSAGES } from "./constants";
import { pdf } from "@react-pdf/renderer";
import LessonPDF from "../CreateLessonAI/LessonPDF";

// Steps
import { FormStep } from "./steps/FormStep";
import { LoadingStep } from "./steps/LoadingStep";
import { ErrorStep } from "./steps/ErrorStep";
import { ResultStep } from "./steps/ResultStep";

// Types
import { CreateLessonAIProps } from "./types";

/**
 * Componente principal para criar planos de aula com IA
 * Gerencia fluxo: Formulário → Carregamento → Resultado/Erro
 */
export function CreateLessonAI({
  isOpen,
  onClose,
  subjects = ["Matemática", "Português", "Ciências", "História", "Geografia"],
  classes = ["1º Ano", "2º Ano", "3º Ano", "4º Ano", "5º Ano"],
  onLessonGenerated,
}: CreateLessonAIProps) {
  const {
    step,
    formData,
    generatedLesson,
    error,
    loadingMessage,
    handleChange,
    setStep,
    setGeneratedLesson,
    setError,
    setLoadingMessage,
    resetForm,
  } = useLessonForm();

  /**
   * Gerencia mudanças de formulário
   */
  const handleFormChange = useCallback(
    (field: keyof typeof formData, value: any) => {
      handleChange(field, value);
    },
    [handleChange],
  );

  /**
   * Inicia o processo de geração de aula
   */
  const handleGenerateLesson = useCallback(async () => {
    try {
      setStep("loading");
      setError(null);

      const lesson = await generateLesson(formData, (message) => {
        setLoadingMessage(message);
      });

      setGeneratedLesson(lesson);
      setStep("result");
      onLessonGenerated?.(lesson);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : MESSAGES.ERROR.GENERATION_FAILED;
      setError(errorMessage);
      setStep("error");
    }
  }, [
    formData,
    setStep,
    setError,
    setLoadingMessage,
    setGeneratedLesson,
    onLessonGenerated,
  ]);

  /**
   * Retorna ao formulário
   */
  const handleBackToForm = useCallback(() => {
    setStep("form");
    setError(null);
  }, [setStep, setError]);

  /**
   * Tenta novamente após erro
   */
  const handleRetry = useCallback(() => {
    handleBackToForm();
  }, [handleBackToForm]);

  /**
   * Salva a aula gerada
   */
  const handleSaveLesson = useCallback(() => {
    if (generatedLesson) {
      onLessonGenerated?.(generatedLesson);
      onClose();
    }
  }, [generatedLesson, onLessonGenerated, onClose]);

  /**
   * Copia o conteúdo para a área de transferência
   */
  const handleCopyLesson = useCallback(() => {
    if (generatedLesson) {
      const content = `
${generatedLesson.title}

Tópico: ${generatedLesson.topic}
Duração: ${generatedLesson.duration} minutos
Dificuldade: ${generatedLesson.difficulty}

OBJETIVOS:
${generatedLesson.objectives.map((obj) => `- ${obj}`).join("\n")}

PLANO DE AULA:
// ✅ CORRETO - Substitua por:
${Object.values(generatedLesson.lessonPlan || {})
  .map((section: any) => `
    ${section.title || 'Seção'}
    ${section.description || ''}
    Atividades: ${Array.isArray(section.activities) ? section.activities.join(', ') : section.activities || 'N/A'}
  `)
  .join("\n")}
      `.trim();

      navigator.clipboard.writeText(content).then(() => {
        alert(MESSAGES.SUCCESS.COPIED);
      });
    }
  }, [generatedLesson]);

  /**
   * Baixa a aula como PDF
   */
  const handleDownloadLesson = useCallback(async () => {
    if (generatedLesson) {
      try {
        const doc = <LessonPDF lesson={generatedLesson} />;
        const blob = await pdf(doc).toBlob();

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${generatedLesson.title}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Erro ao gerar PDF:", error);
        alert("Erro ao gerar o PDF. Tente novamente.");
      }
    }
  }, [generatedLesson]);

  /**
   * Regenera a aula
   */
  const handleRegenerateLesson = useCallback(() => {
    handleGenerateLesson();
  }, [handleGenerateLesson]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        style={{ backgroundColor: "var(--card-bg)" }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between p-6 border-b"
          style={{ borderColor: "var(--border-color)" }}
        >
          <div>
            <h1
              className="text-2xl font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              Gerar Plano de Aula com IA
            </h1>
            <p style={{ color: "var(--text-tertiary)" }}>
              Crie planos de aula personalizados em segundos
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-(--bg-accent) transition"
          >
            <X className="w-6 h-6" style={{ color: "var(--text-primary)" }} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === "form" && (
            <FormStep
              formData={formData}
              subjects={subjects}
              classes={classes}
              onFormChange={handleFormChange}
              onGenerate={handleGenerateLesson}
            />
          )}

          {step === "loading" && <LoadingStep message={loadingMessage} />}

          {step === "error" && (
            <ErrorStep
              error={error}
              onRetry={handleRetry}
              onBack={handleBackToForm}
            />
          )}

          {step === "result" && generatedLesson && (
            <ResultStep
              generatedLesson={generatedLesson}
              onSave={handleSaveLesson}
              onCopy={handleCopyLesson}
              onDownload={handleDownloadLesson}
              onRegenerate={handleRegenerateLesson}
            />
          )}
        </div>

        {/* Footer */}
        <div
          className="p-6 border-t flex justify-end gap-3"
          style={{ borderColor: "var(--border-color)" }}
        >
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg border transition hover:bg-(--bg-accent)"
            style={{
              borderColor: "var(--border-color)",
              color: "var(--text-primary)",
            }}
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateLessonAI;
