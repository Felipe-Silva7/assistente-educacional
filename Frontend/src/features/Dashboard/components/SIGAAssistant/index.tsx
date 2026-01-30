// ===== COMPONENTE PRINCIPAL: SIGA ASSISTANT =====

import React, { useEffect } from "react";
import { useAuth } from "../../../../app/AuthContext";
import { SIGAAssistantProps } from "./types";
import { useDashboardData } from "./hooks/useDashboardData";
import { useChat } from "./hooks/useChat";
import { GeminiService } from "./services/gemini-service";
import { ChatHeader } from "./components/ChatHeader";
import { ChatContainer } from "./components/ChatContainer";
import { ChatInput } from "./components/ChatInput";

export default function SIGAAssistant({
  onClose,
  apiBaseUrl = "http://localhost:8000",
  apiToken,
  geminiApiKey,
}: SIGAAssistantProps) {
  // ===== HOOKS DE AUTENTICAÇÃO =====
  const authContext = useAuth();
  const user = authContext?.user;
  const token = authContext?.token;

  // Usar token passado como prop ou do contexto
  const finalToken = apiToken || token;
  const finalUserId = user?.id || "";

  // ===== DADOS DO DASHBOARD =====
  const { dashboardData, alunosRiscoData, turmasData } = useDashboardData(
    apiBaseUrl,
    finalToken,
  );

  // ===== LÓGICA DO CHAT =====
  const {
    messages,
    loading,
    uploadedFile,
    processUserMessage,
    handleFileUpload,
    handleRemoveFile,
  } = useChat(
    finalUserId,
    finalToken || "",
    dashboardData,
    alunosRiscoData,
    turmasData,
  );

  // ===== INICIALIZAR GEMINI (para compatibilidade) =====
  const geminiServiceRef = React.useRef<GeminiService | null>(null);

  useEffect(() => {
    if (geminiApiKey) {
      geminiServiceRef.current = new GeminiService(geminiApiKey);
    }
  }, [geminiApiKey]);

  // ===== HANDLERS =====
  const [input, setInput] = React.useState("");

  const handleSend = () => {
    if (!input.trim() && !uploadedFile) return;
    processUserMessage(input, uploadedFile || undefined);
    setInput("");
  };

  // ===== RENDER =====
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div
        className="rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden border"
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--border-color)",
        }}
      >
        {/* HEADER */}
        <ChatHeader onClose={onClose} />

        {/* MESSAGES */}
        <ChatContainer messages={messages} loading={loading} />

        {/* INPUT */}
        <ChatInput
          input={input}
          onInputChange={setInput}
          onSend={handleSend}
          uploadedFile={uploadedFile}
          onFileUpload={handleFileUpload}
          onRemoveFile={handleRemoveFile}
          loading={loading}
        />
      </div>
    </div>
  );
}
