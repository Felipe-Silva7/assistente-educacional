/**
 * Componente CreateSlidesAI - Componente principal para geração de apresentações com IA
 * Versão modularizada e refatorada
 */

import React, { useEffect, useCallback } from "react";
import { Presentation, FolderOpen } from "lucide-react";
import { useSlidesForm } from "./hooks/useSlidesForm";
import { useSlidesStorage } from "./hooks/useSlidesStorage";
import { generateSlides } from "./api";
import { getSlideColor, getSlideBgColor } from "./utils";
import { CreateSlidesAIProps, GeneratedSlides } from "./types";

// Steps
import { FormStep } from "./steps/FormStep";
import { LoadingStep } from "./steps/LoadingStep";
import { ResultStep } from "./steps/ResultStep";
import { SavedStep } from "./steps/SavedStep";

export default function CreateSlidesAI({
  onClose,
  onSave,
  initialData,
  classes = [],
  subjects = [],
  isOpen = true,
}: CreateSlidesAIProps) {
  const { step, setStep, formData, updateFormData, resetForm, setInitialData } =
    useSlidesForm();

  const {
    savedPresentations,
    savePresentation,
    deletePresentation,
    loadPresentations,
  } = useSlidesStorage();

  const [generatedSlides, setGeneratedSlides] =
    React.useState<GeneratedSlides | null>(null);
  const [selectedSlide, setSelectedSlide] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(false);

  // Carregar apresentações salvas ao montar
  useEffect(() => {
    loadPresentations();
  }, [loadPresentations]);

  // Aplicar dados iniciais se fornecidos
  useEffect(() => {
    if (initialData) {
      setInitialData(initialData);
    }
  }, [initialData, setInitialData]);

  // Gerar apresentação
  const handleGenerateSlides = useCallback(async () => {
    setStep("loading");
    setIsLoading(true);

    try {
      const slides = await generateSlides(formData);
      setGeneratedSlides(slides);
      setSelectedSlide(0);
      setStep("result");
    } catch (error) {
      console.error("Erro ao gerar slides:", error);
      alert("Ocorreu um erro ao gerar os slides. Por favor, tente novamente.");
      setStep("form");
    } finally {
      setIsLoading(false);
    }
  }, [formData, setStep]);

  // Salvar apresentação
  const handleSaveSlides = useCallback(async () => {
    if (!generatedSlides) return;

    try {
      const success = await savePresentation(generatedSlides);
      if (success) {
        alert("Apresentação salva com sucesso!");
        onSave?.(generatedSlides);
      } else {
        alert("Erro ao salvar a apresentação");
      }
    } catch (error) {
      alert("Erro ao salvar a apresentação");
    }
  }, [generatedSlides, savePresentation, onSave]);

  // Carregar apresentação salva
  const handleLoadPresentation = useCallback(
    (pres: GeneratedSlides) => {
      setGeneratedSlides(pres);
      setFormData({
        title: pres.title,
        subject: pres.subject,
        topic: pres.topic,
        audience: pres.audience,
        slideStyle: pres.slideStyle,
        colorScheme: pres.colorScheme,
        slideCount: pres.slideCount.toString() as any,
        includeImages: true,
        includeDiagrams: true,
        includeExamples: true,
        includeSummary: true,
        customInstructions: "",
      });
      setStep("result");
    },
    [setStep],
  );

  // Deletar apresentação
  const handleDeletePresentation = useCallback(
    async (id: string) => {
      try {
        const success = await deletePresentation(id);
        if (success) {
          alert("Apresentação excluída!");
        }
      } catch (error) {
        alert("Erro ao excluir a apresentação");
      }
    },
    [deletePresentation],
  );

  // Download de apresentação
  const handleDownloadSlides = useCallback((format: string) => {
    console.log(`Baixando slides em formato: ${format}`);
    alert(`Download iniciado em formato ${format}`);
  }, []);

  // Regenerar apresentação
  const handleRegenerate = useCallback(() => {
    setStep("form");
    setGeneratedSlides(null);
    setSelectedSlide(0);
  }, [setStep]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-(--card-bg) rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden border border-(--border-color) flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-(--border-color) flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{
                backgroundColor: getSlideBgColor(formData.colorScheme),
              }}
            >
              <Presentation
                className="w-6 h-6"
                style={{ color: getSlideColor(formData.colorScheme) }}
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
          <div className="flex gap-2">
            <button
              onClick={() => setStep("saved")}
              className="p-2 hover:bg-(--bg-accent) rounded-lg transition"
            >
              <FolderOpen className="w-5 h-5 text-(--text-tertiary)" />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-(--bg-accent) rounded-lg transition"
            >
              <svg
                className="w-5 h-5 text-(--text-tertiary)"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1">
          {step === "saved" && (
            <SavedStep
              savedPresentations={savedPresentations}
              onLoadPresentation={handleLoadPresentation}
              onDeletePresentation={handleDeletePresentation}
              onBack={() => setStep("form")}
            />
          )}

          {step === "form" && (
            <FormStep
              formData={formData}
              onFormChange={updateFormData}
              onGenerate={handleGenerateSlides}
              subjects={subjects}
              classes={classes}
              isLoading={isLoading}
            />
          )}

          {step === "loading" && (
            <LoadingStep colorScheme={formData.colorScheme} />
          )}

          {step === "result" && generatedSlides && (
            <ResultStep
              generatedSlides={generatedSlides}
              slideStyle={formData.slideStyle}
              colorScheme={formData.colorScheme}
              selectedSlide={selectedSlide}
              onSelectSlide={setSelectedSlide}
              onSave={handleSaveSlides}
              onRegenerate={handleRegenerate}
              onDownload={handleDownloadSlides}
            />
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-(--border-color) flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                backgroundColor: getSlideBgColor(formData.colorScheme),
              }}
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                style={{ color: getSlideColor(formData.colorScheme) }}
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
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
