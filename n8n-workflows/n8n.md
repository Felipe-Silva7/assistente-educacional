# 📡 Documentação N8N - SIGA

## 📑 Índice

1. [Visão Geral](#visão-geral)
2. [Arquitetura da Integração](#arquitetura-da-integração)
3. [Workflows N8N](#workflows-n8n)
4. [Variáveis de Ambiente](#variáveis-de-ambiente)
5. [Estrutura de Payloads](#estrutura-de-payloads)
6. [Estrutura de Respostas](#estrutura-de-respostas)
7. [Integração Frontend](#integração-frontend)
8. [Troubleshooting](#troubleshooting)

---

## Visão Geral

N8N é uma plataforma de automação de workflows que atua como **intermediária entre o frontend e a IA (Google Gemini)**. O SIGA utiliza N8N para:

- ✅ Validar e processar dados do frontend
- ✅ Buscar contexto BNCC em banco vetorial (Supabase)
- ✅ Executar prompts IA (Google Gemini)
- ✅ Transformar e validar respostas
- ✅ Retornar dados estruturados ao frontend

### Por que N8N?

- **Separação de responsabilidades**: Frontend não fala diretamente com IA
- **Processamento avançado**: Validação, sanitização, enriquecimento de dados
- **Inteligência BNCC**: Busca vetorial por habilidades curriculares
- **Escalabilidade**: Fluxos complexos sem código no backend
- **Rastreabilidade**: Logs detalhados de cada etapa

---

## Arquitetura da Integração

```
┌─────────────┐
│   Frontend  │  (React / Bun)
│  (Browser)  │
└──────┬──────┘
       │ HTTP POST (JSON payload)
       │ (Variáveis process.env)
       │
       ▼
┌─────────────────────────────────────┐
│        N8N (Self-hosted)            │
│  brennovic08.app.n8n.cloud          │
├─────────────────────────────────────┤
│ 1. Webhook Trigger                  │
│ 2. Validate & Extract (Code Node)   │
│ 3. Vector Search BNCC (Supabase)    │
│ 4. Merge Data Flow                  │
│ 5. Embeddings Model (HuggingFace)   │
│ 6. Generate Content (Gemini LLM)    │
│ 7. Parse & Validate JSON            │
│ 8. Final Response                   │
└──────┬──────────────────────────────┘
       │ HTTP 200 OK (JSON response)
       │
       ▼
┌─────────────┐
│   Frontend  │  (React / Bun)
│  (Browser)  │  Processa e exibe
└─────────────┘
```

---

## Workflows N8N

### 1️⃣ **CreateLessonAI** (Planos de Aula)

**Webhook**: `https://brennovic08.app.n8n.cloud/webhook/11d239d1-88ab-47d7-af7c-316f4e863405`

**Env Var**: `BUN_PUBLIC_N8N_LESSON_WEBHOOK`

**Função**: Gera planos de aula completos alinhados à BNCC

**Nodes**:
```
Webhook Trigger
    ↓
Validate & Extract (extrai titulo, disciplina, serie, tema, objetivo, etc)
    ├→ Vector Search BNCC (busca habilidades)
    └→ Embeddings (gera embeddings de busca)
    ↓
Merge Data Flow (combina dados + contexto BNCC)
    ↓
Google Gemini Chat Model (prompt de geração)
    ↓
Generate BNCC-Aligned Plan (executa prompt)
    ↓
Parse & Validate JSON (limpa markdown, valida JSON)
    ↓
Final Response (formata resposta final)
```

---

### 2️⃣ **CreateSlides** (Apresentações)

**Webhook**: `https://brennovic08.app.n8n.cloud/webhook/CriadorDeSlide`

**Env Var**: `BUN_PUBLIC_N8N_SLIDES_WEBHOOK`

**Função**: Gera apresentações com slides alinhadas à BNCC

**Nodes**: (Similarmente estruturado)
- Webhook → Validate → Vector Search → Merge → Gemini → Parse → Response

---

### 3️⃣ **CreateEvaluation** (Avaliações)

**Webhook**: `https://brennovic08.app.n8n.cloud/webhook/CriadorDeAvaliaçao`

**Env Var**: `BUN_PUBLIC_N8N_EVALUATION_WEBHOOK`

**Função**: Gera provas e atividades avaliativas

**Features**:
- ✅ Distribuição automática (objetivas/dissertativas)
- ✅ Cálculo de pesos
- ✅ Tempo estimado
- ✅ Critérios de avaliação

**Nodes**:
```
Webhook Trigger
    ↓
Validate & Extract (+ cálculo de distribuição)
    ├→ Vector Search BNCC
    └→ Embeddings
    ↓
Merge Data Flow
    ↓
Google Gemini Chat Model
    ↓
Generate BNCC-Aligned Plan
    ↓
Parse & Validate JSON
    ↓
Final Response
```

---

### 4️⃣ **SIGAAssistant** (Chatbot Educacional)

**Webhook**: `https://brennovic08.app.n8n.cloud/webhook/chatbot-educacional`

**Env Var**: `BUN_PUBLIC_N8N_CHATBOT_WEBHOOK`

**Função**: Chatbot IA para análise de dados educacionais

**Features**:
- ✅ Análise de PDFs educacionais
- ✅ Consulta dados do dashboard
- ✅ Detecção automática de intenção
- ✅ Resposta contextualizada

---

## Variáveis de Ambiente

As variáveis são injetadas no frontend pelo servidor Bun e ficam disponíveis em `window.process.env`.

| Variável | Descrição | Valor Padrão |
| :--- | :--- | :--- |
| `BUN_PUBLIC_N8N_LESSON_WEBHOOK` | Webhook para Planos de Aula | `.../webhook/11d239d1...` |
| `BUN_PUBLIC_N8N_SLIDES_WEBHOOK` | Webhook para Slides | `.../webhook/CriadorDeSlide` |
| `BUN_PUBLIC_N8N_EVALUATION_WEBHOOK` | Webhook para Avaliações | `.../webhook/CriadorDeAvaliaçao` |
| `BUN_PUBLIC_N8N_CHATBOT_WEBHOOK` | Webhook para o Assistente | `.../webhook/chatbot-educacional` |
| `BUN_PUBLIC_SUPABASE_URL` | URL do projeto Supabase | - |
| `BUN_PUBLIC_SUPABASE_ANON_KEY` | Chave anônima do Supabase | - |
| `BUN_PUBLIC_GEMINI_API_KEY` | Chave da API do Google Gemini | - |

---

## Estrutura de Payloads

### 1. SIGA Assistant (Chatbot)
```json
{
  "message": "Como está o desempenho da turma?",
  "userId": "uuid-do-usuario",
  "userToken": "jwt-token",
  "sessionId": "session_123456789",
  "userAgent": "Mozilla/...",
  "queryType": "desempenhoTurma"
}
```

### 2. Criador de Slides
```json
{
  "title": "Fotossíntese",
  "subject": "Biologia",
  "topic": "Processo químico",
  "audience": "7º ano",
  "slideStyle": "educativo",
  "colorScheme": "verde",
  "slideCount": 10,
  "includeImages": true,
  "includeDiagrams": true,
  "includeExamples": true,
  "includeSummary": true,
  "customInstructions": "..."
}
```

### 3. Criador de Planos de Aula
```json
{
  "titulo": "Aula sobre Fotossíntese",
  "disciplina": "Biologia",
  "serie": "7º ano",
  "tema": "Fotossíntese",
  "objetivo": "Compreender o processo",
  "tipo_aula": "teorica",
  "duracao": "60 minutos",
  "nivel_dificuldade": "intermediaria",
  "quantidade_alunos": 30,
  "incluir_atividades": true,
  "incluir_materiais": true,
  "incluir_avaliacao": true,
  "instrucoes_personalizadas": "...",
  "origem": "webapp",
  "data_solicitacao": "2026-01-29T..."
}
```

---

## Estrutura de Respostas

### Resposta CreateLessonAI
```typescript
interface LessonResponse {
  success: boolean;
  plano_aula: {
    identificacao: {
      disciplina: string;
      serie: string;
      tema: string;
    };
    tema: string;
    justificativa: string;
    objetivo_geral: string;
    habilidades_bncc: Array<{ codigo: string; descricao: string }>;
    // ... estrutura completa do plano
  };
}
```

---

## Troubleshooting

- **Erro 404/500 no Webhook**: Verifique se o workflow no N8N está **Ativo** e se a URL no `.env` ou `process.env` está correta.
- **CORS Error**: O N8N deve estar configurado para aceitar requisições da URL do frontend (ou usar `*` em ALLOW_CORS_ORIGIN).
- **JSON Inválido**: Certifique-se de que o nó de saída do N8N está retornando um JSON puro, sem markdown ou textos extras.
