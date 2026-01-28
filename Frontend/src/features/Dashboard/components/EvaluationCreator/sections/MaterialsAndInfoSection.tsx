import React, { useState } from "react";
import { FileUp, AlertCircle } from "lucide-react";
import { usePdfExtractor } from "../hooks/usePDFExtractor";

interface MaterialsAndInfoSectionProps {
  isDark: boolean;
  additionalInfo: string;
  onAdditionalInfoChange: (value: string) => void;
  onPdfTextExtracted: (text: string) => void;
}

export const MaterialsAndInfoSection: React.FC<
  MaterialsAndInfoSectionProps
> = ({
  isDark,
  additionalInfo,
  onAdditionalInfoChange,
  onPdfTextExtracted,
}) => {
  const { extractAll, loading, error } = usePdfExtractor();
  const [fileName, setFileName] = useState<string | null>(null);

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const result = await extractAll(file);
      setFileName(result.filename || file.name);
      onPdfTextExtracted(result.text);
      console.log("[UI] ✓ PDF processado com sucesso");
    } catch (err) {
      console.error("[UI] ✗ Erro ao processar PDF:", err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Informações Adicionais */}
      <div
        className="col-span-full rounded-xl p-4 border"
        style={{
          backgroundColor: "var(--bg-accent)",
          borderColor: "var(--border-color)",
        }}
      >
        <label
          className="block text-sm font-semibold mb-3"
          style={{ color: "var(--text-secondary)" }}
        >
          📝 Informações Adicionais
        </label>
        <textarea
          value={additionalInfo}
          onChange={(e) => onAdditionalInfoChange(e.target.value)}
          placeholder="Digite aqui qualquer informação adicional que você deseja que a prova contenha. Ex: 'Incluir questões sobre o capítulo 3', 'Usar linguagem simples', etc."
          className="w-full h-32 px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all"
          style={{
            borderColor: "var(--border-color)",
            backgroundColor: "var(--card-bg)",
            color: "var(--text-primary)",
          }}
        />
        <p className="text-xs mt-2" style={{ color: "var(--text-tertiary)" }}>
          Opcional - Use para personalizar a geração da prova
        </p>
      </div>

      {/* Upload PDF */}
      <div
        className="col-span-full rounded-xl p-4 border"
        style={{
          backgroundColor: "var(--bg-accent)",
          borderColor: "var(--border-color)",
        }}
      >
        <label
          className="block text-sm font-semibold mb-3"
          style={{ color: "var(--text-secondary)" }}
        >
          📄 Materiais de Apoio (PDF)
        </label>

        <div className="space-y-3">
          {/* Dropzone */}
          <label className="block cursor-pointer">
            <div
              className="border-2 border-dashed rounded-lg p-6 text-center transition-colors"
              style={{
                borderColor: "var(--border-color)",
                backgroundColor: "var(--card-bg)",
              }}
            >
              <FileUp
                className="w-8 h-8 mx-auto mb-2"
                style={{ color: "var(--text-tertiary)" }}
              />
              <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                {loading
                  ? "🔄 Processando PDF..."
                  : fileName
                    ? `✓ ${fileName}`
                    : "Clique ou arraste um PDF aqui"}
              </p>
            </div>
            <input
              type="file"
              accept=".pdf"
              onChange={handlePdfUpload}
              disabled={loading}
              className="hidden"
            />
          </label>

          {/* Erro */}
          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-900">
                  Erro ao processar PDF
                </p>
                <p className="text-xs text-red-700">{error}</p>
              </div>
            </div>
          )}

          {/* Sucesso */}
          {fileName && !error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-green-50 border border-green-200">
              <div className="w-5 h-5 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs text-white">✓</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-green-900">
                  PDF processado
                </p>
                <p className="text-xs text-green-700">
                  Texto extraído com sucesso
                </p>
              </div>
            </div>
          )}
        </div>

        <p className="text-xs mt-3" style={{ color: "var(--text-tertiary)" }}>
          Opcional - Máximo 50MB. O texto será extraído e incluído na geração da
          prova.
        </p>
      </div>
    </div>
  );
};
