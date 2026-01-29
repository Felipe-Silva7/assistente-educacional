# 🤖 Assistente SIGA com Gemini 2.0 Flash

Integração de IA generativa ao assistente pedagógico SIGA usando o Google Gemini 2.0 Flash.

## ✨ Recursos

- **📊 Análise Inteligente**: Analisa dados de alunos e turmas com IA
- **📝 Geração de Conteúdo**: Cria planos de aula e atividades personalizadas
- **📄 Análise de PDFs**: Analisa provas, exercícios e planos de aula
- **💬 Chat Contextualizado**: Conversa com contexto dos dados do dashboard
- **🎯 Múltiplos Modos**: Análise de desempenho, revisão de planos, criação rápida

## 🚀 Instalação

### 1. Dependências

As seguintes dependências foram adicionadas ao `package.json`:

```bash
bun install
```

Ou manualmente:

```bash
bun add @google/generative-ai pdfjs-dist
```

### 2. Configuração da API Gemini

1. Acesse [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Faça login com sua conta Google
3. Clique em "Create API Key"
4. Copie a chave gerada

### 3. Variáveis de Ambiente

Copie `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

Configure os valores:

```env
REACT_APP_GEMINI_API_KEY=sua_chave_aqui
REACT_APP_API_BASE_URL=https://sua-api.com.br
REACT_APP_API_TOKEN=seu_token
```

### 4. Inicie o desenvolvimento

```bash
bun dev
```

## 📚 Arquitetura

```
components/
├── TeacherAssistant.tsx      # Componente principal (chat)
├── gemini-service.ts         # Serviço de integração com Gemini
└── Dashboard.tsx             # Integração no dashboard
```

### TeacherAssistant.tsx

Componente React que funciona como interface do usuário para o assistente.

**Props:**

```typescript
interface SIGAAssistantProps {
  onClose: () => void;
  apiBaseUrl?: string;
  apiToken?: string;
  geminiApiKey: string; // OBRIGATÓRIO
}
```

**Features:**

- Chat com histórico de mensagens
- Upload de PDFs para análise
- Detecção automática de intenção
- Ações rápidas pré-configuradas

### gemini-service.ts

Serviço que encapsula toda a lógica de integração com Gemini.

**Métodos:**

```typescript
// Resposta geral com contexto
generateResponse(userMessage, context): Promise<string>

// Análise de PDF
analyzePDF(pdfContent, fileName): Promise<string>

// Geração de atividade personalizada
generateActivity(topic, targetClass, difficulty, context): Promise<string>

// Geração de plano de aula
generateLessonPlan(topic, targetClass, duration, context): Promise<string>

// Análise de desempenho
analyzePerformance(context): Promise<string>
```

## 🎯 Casos de Uso

### 1. Analisar Alunos em Risco

**Pergunta:** "Quais alunos estão precisando de atenção especial?"

**O que acontece:**

- Detecção de intenção: `alunos-risco`
- Carrega dados de alunos com status `risco`
- Envia contexto ao Gemini
- Recebe análise e recomendações

### 2. Criar Atividade

**Pergunta:** "Crie uma atividade de álgebra para o 2º Ano B"

**O que acontece:**

- Detecção de intenção: `criar-atividade`
- Extrai tópico e turma
- Chama `generateActivity()` do Gemini
- Retorna atividade completa com questões

### 3. Revisar Plano de Aula

**Pergunta:** "Preciso de um plano de aula de revisão"

**O que acontece:**

- Detecção de intenção: `plano-aula`
- Chama `generateLessonPlan()`
- Retorna plano estruturado com BNCC

### 4. Analisar PDF

**Ação:** Upload de arquivo PDF

**O que acontece:**

- Extrai texto do PDF usando `pdfjs-dist`
- Envia conteúdo ao `analyzePDF()`
- Retorna análise estruturada

## 🔧 Fluxo de Dados

```
[Usuário digitando pergunta]
       ↓
[handleSendMessage()]
       ↓
[detectIntent()] - Identifica tipo de pergunta
       ↓
[Carrega contexto do Dashboard]
  - Dados de alunos
  - Dados de turmas
  - Histórico de conversa
       ↓
[Chamada ao Gemini via GeminiService]
  - buildSystemPrompt() injeta contexto
  - Envia pergunta + contexto ao modelo
       ↓
[Gemini processa e retorna resposta]
       ↓
[Exibe no chat]
```

## 💬 Exemplo de Contexto Enviado ao Gemini

```
Você é o Assistente SIGA, um tutor inteligente...

📊 DADOS ATUAIS DO DASHBOARD:
- Total de alunos: 150
- Turmas ativas: 5
- Atividades criadas: 42
- Taxa de conclusão geral: 78%
- Alunos que precisam atenção: 8

🚨 ALUNOS EM RISCO:
- João Silva (2º B): 3 atividades pendentes, 45% conclusão
- Maria Santos (1º A): 5 atividades pendentes, 30% conclusão
...
```

## 🎓 Customizações

### Ajustar Temperatura (Criatividade)

Em `gemini-service.ts`:

```typescript
generationConfig: {
  temperature: 0.7,  // 0 = preciso, 1 = criativo
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 2048,
}
```

### Adicionar Nova Intenção

Em `detectIntent()`:

```typescript
if (input.includes("minha-palavra-chave")) {
  return "minha-nova-intencao";
}
```

Depois em `processUserMessage()`:

```typescript
else if (intent === "minha-nova-intencao") {
  responseContent = await geminiServiceRef.current.minhaNovaFuncao(...);
}
```

### Customizar Prompt do Sistema

Em `buildSystemPrompt()` do `gemini-service.ts`:

```typescript
let systemPrompt = `Você é o Assistente SIGA, especializado em ${disciplina}...`;
// Adicione instruções específicas
```

## 🔒 Segurança em Produção

⚠️ **NUNCA exponha a chave da API no frontend!**

### Solução Recomendada

1. **Backend Gateway**:

```typescript
// Backend (Node.js/Express)
POST /api/gemini/chat
{
  "message": "pergunta",
  "context": { ... }
}

// Chama Gemini com chave privada
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
```

2. **Frontend chama seu backend**:

```typescript
const response = await fetch("https://sua-api/gemini/chat", {
  method: "POST",
  headers: { Authorization: `Bearer ${apiToken}` },
  body: JSON.stringify({ message, context }),
});
```

## 📊 Limites da API Gratuita

- **15 requisições/minuto**
- **1.500 requisições/dia**
- **1 milhão de tokens/mês**

[Monitore em: Google AI Studio](https://aistudio.google.com/app/apikey)

## 🐛 Troubleshooting

### "API key not valid"

```bash
# Verifique:
✓ Chave copiada corretamente
✓ Copiada em .env.local (não .env)
✓ Servidor reiniciado após mudança
```

### "Failed to extract PDF"

```bash
# Verifique:
✓ Arquivo é PDF válido
✓ pdfjs-dist instalado: npm install pdfjs-dist
✓ Arquivo não está corrompido
```

### "429 Too Many Requests"

```bash
# Solução:
✓ Aguarde alguns minutos
✓ Upgrade do plano da API
✓ Implemente rate limiting no backend
```

### Componente não renderiza

```bash
# Verifique:
✓ geminiApiKey está sendo passado
✓ Sem erros no console
✓ Cache limpo: Ctrl+Shift+Delete → Hard refresh
```

## 📖 Documentação Oficial

- [Google Generative AI JS SDK](https://ai.google.dev/tutorials/nodejs_quickstart)
- [Gemini API Docs](https://ai.google.dev/docs)
- [PDF.js Documentation](https://mozilla.github.io/pdf.js/)

## 🤝 Suporte

Problemas? Consulte:

1. Console do navegador (F12)
2. Logs da API Gemini
3. Testes no [Google AI Studio](https://aistudio.google.com/)

## 📝 Notas

- O serviço Gemini é chamado **toda vez** que o usuário envia uma mensagem
- O histórico de conversa é mantido apenas na sessão atual
- PDFs são analisados localmente antes de enviar ao Gemini
- Contexto do dashboard é injetado automaticamente em cada request

## 🎉 Próximos Passos

- [ ] Implementar persistência de chat no banco de dados
- [ ] Adicionar streaming de respostas
- [ ] Cache de contexto para performance
- [ ] Análise de sentimento de mensagens
- [ ] Geração de relatórios automáticos
- [ ] Integração com Google Docs/Sheets
