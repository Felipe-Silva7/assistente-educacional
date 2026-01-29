// ===== BARREL EXPORT =====

// Types
export * from "./types";

// Hooks
export { useChat } from "./hooks/useChat";
export { useDashboardData } from "./hooks/useDashboardData";
export { useN8NIntegration } from "./hooks/useN8NIntegration";

// Services
export { GeminiService } from "./services/gemini-service";
export { createAPIService } from "./services/api-service";

// Components
export { ChatHeader } from "./components/ChatHeader";
export { MessageBubble } from "./components/MessageBubble";
export { ChatContainer } from "./components/ChatContainer";
export { ChatInput } from "./components/ChatInput";

// Utils
export * from "./utils/constants";
export { detectIntent, mapIntentToQueryType } from "./utils/intentDetector";
export {
  extractTextFromPDF,
  isValidPDF,
  formatFileSize,
} from "./utils/fileUtils";

// Main Component
export { default } from "./index";
