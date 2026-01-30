# SIGAAssistant - Componente Modular de IA para Educadores

## 📋 Visão Geral

O **SIGAAssistant** é um componente React modular que integra inteligência artificial (Gemini 2.5 Flash Lite) com orquestração via N8N para auxiliar professores na:

- 📊 Análise de desempenho de alunos e turmas
- 📝 Criação de planos de aula personalizados
- 🎯 Geração de atividades e exercícios
- 📄 Análise de documentos (PDFs)
- 💡 Sugestões pedagógicas baseadas em dados

## 🏗️ Arquitetura

```
SIGAAssistant/
├── index.tsx                 # Componente principal
├── types.ts                  # Interfaces e tipos
├── hooks/                    # Hooks customizados
│   ├── useDashboardData.ts   # Gerenciamento de dados do dashboard
│   ├── useN8NIntegration.ts  # Integração com webhook N8N
│   └── useChat.ts            # Lógica do chat
├── services/                 # Serviços de negócio
│   ├── gemini-service.ts     # Integração com Gemini AI
│   └── api-service.ts        # Cliente HTTP genérico
├── components/               # Componentes React
│   ├── ChatHeader.tsx        # Cabeçalho com botão de fechar
│   ├── MessageBubble.tsx     # Exibição de mensagens
│   ├── ChatContainer.tsx     # Container scrollável
│   └── ChatInput.tsx         # Entrada de texto + upload
├── utils/                    # Utilitários
│   ├── constants.ts          # Constantes e mensagens
│   ├── intentDetector.ts     # Detecção de intenção do usuário
│   └── fileUtils.ts          # Utilitários de arquivo/PDF
└── index.ts                  # Barrel export
```

## 🚀 Uso

### Instalação

```tsx
import SIGAAssistant from "@/features/Dashboard/components/common/SIGAAssistant";
```

### Exemplo de Uso

```tsx
const [showAssistant, setShowAssistant] = useState(false);

return (
  <>
    <button onClick={() => setShowAssistant(true)}>
      Abrir Assistente
    </button>

    {showAssistant && (
      <SIGAAssistant
        onClose={() => setShowAssistant(false)}
        apiBaseUrl="http://localhost:8000"
        apiToken={userToken}
        geminiApiKey={process.env.BUN_PUBLIC_GEMINI_API_KEY || ""}
      />
    )}
  </>
);
```

## 🪝 Hooks Customizados

### `useDashboardData(apiBaseUrl, apiToken)`

Gerencia dados do dashboard do backend.

```tsx
const {
  dashboardData,      // Dados completos do dashboard
  alunosRiscoData,    // Lista de alunos em risco
  turmasData,         // Lista de turmas
  loading,            // Estado de carregamento
  error,              // Mensagem de erro
  refetch: {
    fetchDashboardData,
    fetchAlunosRisco,
    fetchTurmas,
  }
} = useDashboardData(apiBaseUrl, apiToken);
```

### `useChat(userId, userToken, dashboardData, alunosRiscoData, turmasData)`

Gerencia a lógica do chat e processamento de mensagens.

```tsx
const {
  messages,           // Array de mensagens
  loading,            // Estado de processamento
  uploadedFile,       // Arquivo PDF enviado
  processUserMessage, // (input, file?) => Promise<void>
  handleFileUpload,   // (e: ChangeEvent) => void
  handleRemoveFile,   // () => void
  clearHistory,       // () => void
} = useChat(userId, userToken, dashboardData, alunosRiscoData, turmasData);
```

### `useN8NIntegration()`

Integra com webhook do N8N.

```tsx
const { callN8NWebhook } = useN8NIntegration();

const response = await callN8NWebhook(
  "Qual é a taxa de conclusão da turma?",
  userId,
  userToken,
  "analise_desempenho"
);
```

## 🔧 Serviços

### `GeminiService`

Integração com Gemini 2.5 Flash Lite.

```tsx
const gemini = new GeminiService(apiKey);

// Gerar resposta
const response = await gemini.generateResponse(
  "Crie uma atividade sobre álgebra",
  { dashboardData, alunosRisco: [] }
);

// Analisar PDF
const analysis = await gemini.analyzePDF(pdfContent, "prova.pdf");

// Gerar atividade
const activity = await gemini.generateActivity(
  "Funções quadráticas",
  "2º Ano",
  "médio",
  { dashboardData }
);

// Gerar plano de aula
const lessonPlan = await gemini.generateLessonPlan(
  "Análise combinatória",
  "3º Ano",
  50,
  { dashboardData }
);

// Analisar desempenho
const analysis = await gemini.analyzePerformance({
  dashboardData,
  alunosRisco: [],
});
```

### `createAPIService(baseURL, token)`

Cliente HTTP genérico com autenticação Bearer.

```tsx
const { dashboardAPI, api } = createAPIService(baseURL, token);

// Usar dashboard API
const overview = await dashboardAPI.getOverview();
const atRiskStudents = await dashboardAPI.getAtRiskStudents();
const classes = await dashboardAPI.getClasses();

// Ou usar API genérica
const custom = await api.get("/api/v1/custom-endpoint");
const created = await api.post("/api/v1/resource", { data });
```

## 📊 Fluxo de Dados

```
Usuário digita mensagem
        ↓
detectIntent() → mapIntentToQueryType()
        ↓
callN8NWebhook(message, queryType)
        ↓
N8N processa (pode chamar Gemini)
        ↓
Resposta retorna → exibe na UI
```

## ⚙️ Configuração de Ambiente

Variáveis necessárias:

```bash
# .env.local ou .env
BUN_PUBLIC_GEMINI_API_KEY=sua_chave_gemini
BUN_PUBLIC_N8N_WEBHOOK_URL=https://seu-n8n.com/webhook-test/seu-webhook
```

## 🎯 Tipos de Query

```tsx
type QueryType =
  | "geral"                    // Pergunta geral
  | "alunos_com_dificuldade"   // Análise de alunos em risco
  | "criar_atividade"          // Geração de atividade
  | "criar_plano_aula"         // Geração de plano de aula
  | "analise_desempenho"       // Análise de desempenho
  | "analisar_pdf";            // Análise de documento PDF
```

## 🎨 Customização de Estilos

O componente usa **Tailwind CSS** com suporte a **modo escuro** (dark:).

Classes principais:
- `.bg-blue-500` - Cores principais
- `.dark:bg-gray-900` - Modo escuro
- `.rounded-2xl` - Bordas arredondadas
- `.shadow-lg` - Sombras

## 📝 Constantes

Veja `utils/constants.ts` para:
- `N8N_WEBHOOK_URL` - URL do webhook N8N
- `INITIAL_MESSAGE` - Mensagem inicial do assistente
- `INTENT_KEYWORDS` - Palavras-chave para detecção de intenção
- `ERROR_MESSAGES` - Mensagens de erro padronizadas
- `LOADING_MESSAGE` - Mensagem de carregamento

## 🔐 Segurança

- ✅ Autenticação via Bearer Token
- ✅ Validação de arquivo PDF
- ✅ Sanitização de entrada
- ✅ Tratamento de erros robusto

## 🚀 Performance

- ✅ Lazy loading de pdfjs-dist via CDN
- ✅ Memoização de callbacks com useCallback
- ✅ Auto-scroll otimizado para chat
- ✅ Estado mínimo necessário

## 📚 Exemplo Completo

```tsx
import SIGAAssistant, { useChat, useDashboardData } from "@/features/Dashboard/components/common/SIGAAssistant";
import { useAuth } from "@/app/AuthContext";
import { useState } from "react";

export function TeacherDashboard() {
  const { user, token } = useAuth();
  const [showAssistant, setShowAssistant] = useState(false);

  if (!user) return <div>Não autenticado</div>;

  return (
    <div>
      <button onClick={() => setShowAssistant(true)}>
        💬 Abrir Assistente SIGA
      </button>

      {showAssistant && (
        <SIGAAssistant
          onClose={() => setShowAssistant(false)}
          apiBaseUrl="http://localhost:8000"
          apiToken={token}
          geminiApiKey={process.env.BUN_PUBLIC_GEMINI_API_KEY || ""}
        />
      )}
    </div>
  );
}
```

## 🐛 Troubleshooting

**Problema**: Webhook N8N não responde
- **Solução**: Verifique BUN_PUBLIC_N8N_WEBHOOK_URL e se N8N está rodando

**Problema**: Chave Gemini inválida
- **Solução**: Verifique BUN_PUBLIC_GEMINI_API_KEY nas variáveis de ambiente

**Problema**: PDF não extrair texto
- **Solução**: Certifique-se de que o arquivo é um PDF válido (não criptografado)

**Problema**: Usuário não autenticado
- **Solução**: Verifique se AuthContext está fornecendo user e token

## 📄 Licença

Parte do projeto SIGA Hackathon II
