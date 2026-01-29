# 📁 Documentação do Frontend

## ⚠️ Pré-requisitos

Para executar este projeto, é **obrigatório** ter o **[Bun](https://bun.sh/)** instalado em sua máquina. O Bun é utilizado como runtime, gerenciador de pacotes e bundler.

Para instalar o Bun (Linux/macOS/WSL):

```bash
curl -fsSL https://bun.sh/install | bash
```

## 🚀 Tecnologias Escolhidas

Estas tecnologias foram selecionadas para maximizar a produtividade, performance e qualidade do código durante o hackathon:

- **⚡ Bun**: Escolhido por ser incrivelmente rápido. Ele substitui o Node.js, npm, webpack e jest em uma única ferramenta. Em um hackathon, a velocidade de instalação de dependências e startup do servidor faz toda a diferença.
- **⚛️ React 19**: A biblioteca de UI mais madura e robusta. A versão 19 traz melhorias de performance e novas APIs que facilitam a construção de interfaces complexas e reativas.
- **🎨 Tailwind CSS**: Permite estilização rápida sem sair do HTML (JSX). Garante um design system consistente, responsivo e com suporte nativo a dark mode, essencial para a estética moderna do projeto.
- **📘 TypeScript**: Adiciona tipagem estática ao JavaScript. Isso previne uma classe inteira de erros comuns, melhora o autocomplete da IDE e facilita a manutenção do código, especialmente quando a IA gera partes dele.

---

## 🛠️ Comandos do Projeto

Para instalar as dependências:

```bash
bun install
```

Para iniciar o servidor de desenvolvimento:

```bash
bun dev
```

Para executar em produção:

```bash
bun start
```

Este projeto utiliza uma estrutura modular e escalável.

## 📁 Estrutura do Frontend — Bun + React + Tailwind

```txt
.
├── 📁 docs
│   └── 📁 img
│   │   ├── 📄 config.img
│   │   ├── 📄 dashboard.png
│   │   ├── 📄 homepage.png
│   │   ├── 📄 login.png
│   │   └── 📄 modals.png
├── 📁 public
│   └── 📄 favicon.svg
├── 📁 src
│   ├── 📁 app
│   │   ├── 📄 App.tsx
│   │   ├── 📄 AuthContext.tsx
│   │   ├── 📄 ProtectedRoute.tsx
│   │   ├── 📄 SchoolProfileContext.tsx
│   │   └── 📄 ThemeContext.tsx
│   ├── 📁 assets
│   │   └── 📁 images
│   │       ├── 📄 logo-clean.png
│   │       ├── 📄 logo-clean-removebg.png
│   │       ├── 📄 logo.png
│   │       └── 📄 logo-removebg.png
│   ├── 📁 components
│   │   ├── 📁 layout
│   │   │   └── 📄 ProfileMenu.tsx
│   │   └── 📁 ui
│   │       └── 📄 Skeletons.tsx
│   ├── 📁 features
│   │   ├── 📁 activities
│   │   │   ├── 📁 components
│   │   │   │   ├── 📄 ActivitiesManager.tsx
│   │   │   │   └── 📄 ActivityCheckIn.tsx
│   │   │   └── 📄 ActivitiesPage.tsx
│   │   ├── 📁 auth
│   │   │   ├── 📄 ForgotPassword.tsx
│   │   │   ├── 📄 Login.tsx
│   │   │   └── 📄 Register.tsx
│   │   ├── 📁 Dashboard
│   │   │   ├── 📁 components
│   │   │   │   ├── 📄 AIActivityCreator.tsx
│   │   │   │   ├── 📁 common
│   │   │   │   │   ├── 📄 IconButton.tsx
│   │   │   │   │   ├── 📄 index.ts
│   │   │   │   │   ├── 📄 LoadingSpinner.tsx
│   │   │   │   │   └── 📄 ModalLayout.tsx
│   │   │   │   ├── 📁 CreateLessonAI
│   │   │   │   │   ├── 📄 api.ts
│   │   │   │   │   ├── 📄 constants.ts
│   │   │   │   │   ├── 📁 hooks
│   │   │   │   │   │   └── 📄 useLessonForm.ts
│   │   │   │   │   ├── 📄 index.tsx
│   │   │   │   │   ├── 📄 __init__.ts
│   │   │   │   │   ├── 📄 LessonPDF.tsx
│   │   │   │   │   ├── 📁 result
│   │   │   │   │   │   ├── 📄 ActionButtons.tsx
│   │   │   │   │   │   ├── 📄 ActivitiesSection.tsx
│   │   │   │   │   │   ├── 📄 BNCCSection.tsx
│   │   │   │   │   │   ├── 📄 LessonHeader.tsx
│   │   │   │   │   │   ├── 📄 LessonPlanSection.tsx
│   │   │   │   │   │   ├── 📄 MaterialsSection.tsx
│   │   │   │   │   │   └── 📄 ObjectivesSection.tsx
│   │   │   │   │   ├── 📁 sections
│   │   │   │   │   │   ├── 📄 CustomInstructionsSection.tsx
│   │   │   │   │   │   ├── 📄 index.tsx
│   │   │   │   │   │   ├── 📄 LessonInfoSection.tsx
│   │   │   │   │   │   ├── 📄 LessonTypeSection.tsx
│   │   │   │   │   │   ├── 📄 ObjectivesSection.tsx
│   │   │   │   │   │   └── 📄 SettingsSection.tsx
│   │   │   │   │   ├── 📁 steps
│   │   │   │   │   │   ├── 📄 ErrorStep.tsx
│   │   │   │   │   │   ├── 📄 FormStep.tsx
│   │   │   │   │   │   ├── 📄 __init__.ts
│   │   │   │   │   │   ├── 📄 LoadingStep.tsx
│   │   │   │   │   │   └── 📄 ResultStep.tsx
│   │   │   │   │   ├── 📄 types.ts
│   │   │   │   │   └── 📄 utils.ts
│   │   │   │   ├── 📁 CreateSlidesAI
│   │   │   │   │   ├── 📄 api.ts
│   │   │   │   │   ├── 📄 constants.ts
│   │   │   │   │   ├── 📁 hooks
│   │   │   │   │   │   ├── 📄 index.ts
│   │   │   │   │   │   ├── 📄 useSlidesForm.ts
│   │   │   │   │   │   └── 📄 useSlidesStorage.ts
│   │   │   │   │   ├── 📄 index.tsx
│   │   │   │   │   ├── 📄 __init__.ts
│   │   │   │   │   ├── 📁 result
│   │   │   │   │   │   ├── 📄 ActionButtons.tsx
│   │   │   │   │   │   ├── 📄 HeaderSection.tsx
│   │   │   │   │   │   ├── 📄 ResourcesSection.tsx
│   │   │   │   │   │   ├── 📄 SlidePreviewSection.tsx
│   │   │   │   │   │   ├── 📄 SlideThumbnails.tsx
│   │   │   │   │   │   ├── 📄 StructureSection.tsx
│   │   │   │   │   │   └── 📄 TipsSection.tsx
│   │   │   │   │   ├── 📁 sections
│   │   │   │   │   │   ├── 📄 BasicInfoSection.tsx
│   │   │   │   │   │   ├── 📄 ColorSchemeSection.tsx
│   │   │   │   │   │   ├── 📄 CustomInstructionsSection.tsx
│   │   │   │   │   │   ├── 📄 SlideOptionsSection.tsx
│   │   │   │   │   │   └── 📄 SlideStyleSection.tsx
│   │   │   │   │   ├── 📁 SlideTemplates
│   │   │   │   │   │   ├── 📄 index.tsx
│   │   │   │   │   │   └── 📄 SlideRenderer.tsx
│   │   │   │   │   ├── 📁 steps
│   │   │   │   │   │   ├── 📄 FormStep.tsx
│   │   │   │   │   │   ├── 📄 LoadingStep.tsx
│   │   │   │   │   │   ├── 📄 ResultStep.tsx
│   │   │   │   │   │   └── 📄 SavedStep.tsx
│   │   │   │   │   ├── 📄 types.ts
│   │   │   │   │   └── 📄 utils.ts
│   │   │   │   ├── 📁 EvaluationCreator
│   │   │   │   │   ├── 📄 api.ts
│   │   │   │   │   ├── 📄 constants.ts
│   │   │   │   │   ├── 📄 exports.ts
│   │   │   │   │   ├── 📁 hooks
│   │   │   │   │   │   ├── 📄 useClassesData.ts
│   │   │   │   │   │   ├── 📄 useEvaluationForm.ts
│   │   │   │   │   │   ├── 📄 usePDFExtractor.ts
│   │   │   │   │   │   └── 📄 useUserData.ts
│   │   │   │   │   ├── 📄 index.tsx
│   │   │   │   │   ├── 📁 layout
│   │   │   │   │   │   ├── 📄 ModalHeader.tsx
│   │   │   │   │   │   └── 📄 ModalLayout.tsx
│   │   │   │   │   ├── 📁 pdf
│   │   │   │   │   │   ├── 📄 PDFGenerator.ts
│   │   │   │   │   │   ├── 📄 PDFRenderer.tsx
│   │   │   │   │   │   └── 📄 PDFStyles.ts
│   │   │   │   │   ├── 📁 preview
│   │   │   │   │   │   ├── 📄 EssayQuestions.tsx
│   │   │   │   │   │   ├── 📄 EvaluationHeader.tsx
│   │   │   │   │   │   ├── 📄 FooterSection.tsx
│   │   │   │   │   │   ├── 📄 InstructionsSection.tsx
│   │   │   │   │   │   ├── 📄 ObjectiveQuestions.tsx
│   │   │   │   │   │   └── 📄 PreviewHeader.tsx
│   │   │   │   │   ├── 📄 README.md
│   │   │   │   │   ├── 📁 sections
│   │   │   │   │   │   ├── 📄 ActionsSection.tsx
│   │   │   │   │   │   ├── 📄 ClassSection.tsx
│   │   │   │   │   │   ├── 📄 EvaluationInfoSection.tsx
│   │   │   │   │   │   ├── 📄 EvaluationTypeSection.tsx
│   │   │   │   │   │   ├── 📄 MaterialsAndInfoSection.tsx
│   │   │   │   │   │   ├── 📄 QuestionsCustomizationSection.tsx
│   │   │   │   │   │   ├── 📄 QuestionsDistributionSection.tsx
│   │   │   │   │   │   └── 📄 SchoolInfoSection.tsx
│   │   │   │   │   ├── 📁 steps
│   │   │   │   │   │   ├── 📄 FormStep.tsx
│   │   │   │   │   │   └── 📄 PreviewStep.tsx
│   │   │   │   │   ├── 📄 structure.sh
│   │   │   │   │   ├── 📄 types.ts
│   │   │   │   │   ├── 📁 utils
│   │   │   │   │   │   └── 📄 pdfExtractor.ts
│   │   │   │   │   └── 📄 utils.ts
│   │   │   │   ├── 📁 files
│   │   │   │   │   └── 📄 UploadFileModal.tsx
│   │   │   │   ├── 📄 FilesManager.tsx
│   │   │   │   ├── 📄 ReportsManager.tsx
│   │   │   │   ├── 📄 SchoolProfileManager.tsx
│   │   │   │   ├── 📄 SchoolProfileSwitcher.tsx
│   │   │   │   ├── 📄 SlideTemplates.tsx
│   │   │   │   └── 📄 SubjectsManager.tsx
│   │   │   ├── 📄 Dashboard.test.tsx
│   │   │   └── 📄 Dashboard.tsx
│   │   ├── 📁 home
│   │   │   └── 📄 HomePage.tsx
│   │   ├── 📁 profile
│   │   │   └── 📄 ProfilePage.tsx
│   │   ├── 📁 reports
│   │   │   ├── 📁 components
│   │   │   │   └── 📄 StudentPerformanceManager.tsx
│   │   ├── 📁 settings
│   │   │   └── 📄 SettingsPage.tsx
│   │   └── 📁 turmas
│   │       ├── 📁 components
│   │       │   ├── 📄 ClassesManager.tsx
│   │       │   └── 📄 StudentsManager.tsx
│   │       └── 📄 TurmasPage.tsx
│   ├── 📁 hooks
│   │   ├── 📄 useActivities.ts
│   │   ├── 📄 useAuth.ts
│   │   ├── 📄 useClasses.ts
│   │   ├── 📄 useDashboard.ts
│   │   ├── 📄 useEnrollments.ts
│   │   ├── 📄 useGrades.ts
│   │   ├── 📄 useRealtime.ts
│   │   └── 📄 useStudents.ts
│   ├── 📁 lib
│   │   ├── 📁 api
│   │   │   ├── 📄 activities.ts
│   │   │   ├── 📄 auth.ts
│   │   │   ├── 📄 classes.ts
│   │   │   ├── 📄 client.ts
│   │   │   ├── 📄 dashboard.ts
│   │   │   ├── 📄 disciplines.ts
│   │   │   ├── 📄 enrollments.ts
│   │   │   ├── 📄 grades.ts
│   │   │   ├── 📄 index.ts
│   │   │   ├── 📄 materials.ts
│   │   │   ├── 📄 reports.ts
│   │   │   ├── 📄 school_profiles.ts
│   │   │   ├── 📄 students.ts
│   │   │   ├── 📄 types.ts
│   │   │   └── 📄 users.ts
│   │   ├── 📁 types
│   │   │   └── 📄 evaluation.ts
│   │   ├── 📄 queryClient.ts
│   │   └── 📄 supabase.ts
│   ├── 📁 styles
│   │   └── 📄 index.css
│   ├── 📁 types
│   │   └── 📄 index.ts
│   ├── 📄 Frontend.tsx
│   ├── 📄 setup-tests.ts
│   └── 📄 simple.test.tsx
├── 📄 build.ts
├── 📄 bun-env.d.ts
├── 📄 bunfig.toml
├── 📄 bun.lock
├── 📄 DOCS-FRONT.md
├── 📄 index.html
├── 📄 index.ts
├── 📄 ngrok.yml
├── 📄 package.json
├── 📄 proxy.ts
└── 📄 tsconfig.json
```

---

## 🏗️ Detalhes Técnicos e Arquitetura Específica

Ao contrário de um boilerplate padrão, este projeto possui organizações específicas para atender aos requisitos do Hackathon (IA Generativa e RAG).

### 🎨 `src/features/Dashboard` — O Coração da Aplicação

Aqui reside a lógica principal do **SIGA**. A pasta `components` não é apenas visual, mas contém sub-aplicações inteiras:

- **`CreateLessonAI/`**: Módulo complexo para geração de planos de aula.
  - Possui seu próprio gerenciamento de estado (`hooks/useLessonForm.ts`).
  - Divide o processo em etapas (`steps/`) para melhor UX.
  - Gera PDFs dinamicamente (`LessonPDF.tsx`) usando `react-pdf`.
- **`CreateSlidesAI/`**: Gerador de slides inteligente.
  - Utiliza templates (`SlideTemplates/`) para renderizar apresentações visualmente ricas.
  - Converte estrutura de texto da IA em componentes React renderizáveis.

- **`EvaluationCreator/`**: Módulo avançado para criação e exportação de avaliações.
  - **Arquitetura Modular**:
    - `pdf/`: Geração de PDF no cliente usando HTML/CSS (`PDFRenderer.tsx`) com estilos de impressão dedicados (`PDFStyles.ts`).
    - `preview/`: Visualização WYSIWYG da prova antes da impressão.
    - `steps/`: Separação lógica entre entrada de dados (`FormStep.tsx`) e revisão (`PreviewStep.tsx`).
  - **Funcionalidades Chave**:
    - **RAG (Retrieval-Augmented Generation)**: Extrai texto de PDFs enviados (`utils/pdfExtractor.ts`) para gerar questões contextuais via N8N.
    - **Exportação A4**: Layout otimizado para impressão física, garantindo paginação correta.
  - **Fluxo de Dados**:
    1. **Inicialização**: Carrega dados do usuário e turmas (`hooks/useClassesData.ts`).
    2. **Geração**: Envia prompt ao N8N -> IA gera JSON -> Parser valida estrutura.
    3. **Renderização**: Transforma JSON em componentes React visualizáveis.
  - **Troubleshooting Comum**:
    - *PDF não abre*: Verificar bloqueador de pop-ups (uso de `window.open`).
    - *Conteúdo Vazio*: Validar webhook N8N e logs de resposta da API (`api.ts`).

### 🎣 `src/hooks/` — Lógica Reativa Customizada

Além dos hooks padrões, temos hooks especializados para o domínio educacional e técnico:

- **`useRealtime.ts`**: Integração com Supabase Realtime para atualizações instantâneas no dashboard (ex: notificação de quando uma aula foi gerada pela IA).
- **`useAuth.ts`**: Gerencia sessão, persistência de login e regras de proteção de rotas (`ProtectedRoute.tsx`).
- **`useDashboard.ts`**: Centraliza a lógica de dados do dashboard, agregando informações de turmas, alunos e atividades.

### 🔌 `src/lib/api/` — Camada de Serviços Tipada

A comunicação com o Backend (FastAPI + Supabase) não é feita diretamente nos componentes.

- Arquivos como `activities.ts`, `grades.ts`, `materials.ts` exportam funções assíncronas tipadas.
- **`client.ts`**: Configura o cliente HTTP, interceptors de autenticação e tratamento de erros global.
- **`supabase.ts`**: Configuração do cliente Supabase para autenticação e operações diretas no banco (quando necessário bypass na API).

### 🛠️ Configurações Específicas de Infraestrutura

- **📄 `proxy.ts`**: Um servidor proxy customizado (rodando com Bun) para contornar problemas de **CORS** durante o desenvolvimento local, permitindo que o frontend converse com APIs externas ou com o backend sem bloqueios de navegador.
- **📄 `ngrok.yml`**: Configuração para expor o localhost para a internet. Vital para testar webhooks ou apresentar o projeto rodando localmente em dispositivos móveis durante a demo.
- **📄 `bunfig.toml`**: Configurações de otimização do Bun, definindo caminhos e comportamentos do runtime.

---

## 🎨 Design System e Estilização

O projeto adota uma abordagem de **Utility-First** com Tailwind CSS, complementada por componentes base.

### Tokens e Tema (`tailwind.config.js`)

As cores, espaçamentos e fontes são definidos centralmente para garantir consistência visual.

- **Cores Semânticas**: Utilizamos variáveis CSS para suportar **Dark Mode** nativamente (`--background`, `--foreground`, etc.).
- **Responsividade**: Breakpoints móveis-primeiro (`sm`, `md`, `lg`, `xl`).

### Componentes UI (`src/components/ui`)

Adotamos o padrão **shadcn/ui** (ou similar) para componentes primitivos acessíveis.

- **Radix UI**: Usado para primitivos complexos (Dialogs, Popovers, Tabs) garantindo acessibilidade (WAI-ARIA).
- **Lucide React**: Biblioteca de ícones consistente e leve.

---

## 🔁 Gerenciamento de Estado e Data Fetching

A aplicação evita o uso excessivo de `useEffect` para dados, preferindo bibliotecas especializadas.

### Server State (React Query / TanStack Query)

Todo dado que vem do backend é tratado como cache, não state global.

- **Cache & Revalidação**: Dados são cacheados e revalidados automaticamente ao focar na janela ou recuperar conexão.
- **Optimistic Updates**: A interface atualiza instantaneamente antes da confirmação do servidor para melhor UX (ex: marcar atividade como concluída).

```typescript
// Exemplo de hook customizado
const { data, isLoading } = useQuery({
  queryKey: ['lessons', classId],
  queryFn: () => getLessons(classId)
});
```

### Client State

- **Context API**: Usado apenas para estados verdadeiramente globais e estáticos (Sessão de Usuário, Tema, Toast Notifications).
- **Local State**: `useState` e `useReducer` para interações locais de componentes.

---

## 🧪 Estratégia de Testes

Para garantir a confiabilidade do frontend, adotamos:

### Testes Unitários (`*.test.tsx`)

Focados em lógica de componentes isolados e utilitários.

- **Ferramenta**: Bun Test (runner nativo ultra-rápido) + React Testing Library.
- **O que testamos**:
  - Renderização condicional.
  - Formatação de dados.
  - Lógica de hooks customizados.

### Testes de Integração

Simulam fluxos de usuário dentro de features específicas (ex: Preencher formulário de plano de aula e submeter).

---

## 🔒 Segurança e Autenticação

A segurança é tratada em camadas no Frontend:

1. **Authentication**: Gerenciada pelo Supabase Auth (JWT). O token é armazenado de forma segura e anexado automaticamente às requisições via interceptors no `lib/api/client.ts`.
2. **Authorization (RBAC)**: O `ProtectedRoute` verifica não apenas se existe sessão, mas se o usuário tem permissão para acessar a rota (ex: professor vs aluno).
3. **Validação de Dados (Zod)**: Todos os inputs de formulário são validados com `zod` antes de serem enviados ao servidor, garantindo tipagem forte e feedback imediato de erro.

---

## ⚡ Performance e Otimização

Seguimos as Core Web Vitals para garantir uma experiência fluida:

- **Code Splitting**: Rotas são carregadas sob demanda (`lazy` loading), reduzindo o bundle inicial.
- **Asset Optimization**: Imagens são servidas em formatos modernos (WebP) e o Bun realiza o tree-shaking agressivo no build de produção.
- **Memoização**: Uso estratégico de `useMemo` e `useCallback` em componentes de renderização pesada (como as tabelas de notas e listas de atividades).

---

## 🚀 CI/CD e Deploy

O pipeline de entrega contínua está configurado para automação total:

1. **Linting & Formatting**: `biu` (Biome ou ESLint) roda no pre-commit para garantir padrão de código.
2. **Type Checking**: O build falha se houver erros de TypeScript.
3. **Build**: O comando `bun run build` gera os arquivos estáticos na pasta `dist/`.
4. **Hospedagem**: O projeto é agnóstico, mas otimizado para deploy em Vercel, Netlify ou container Docker (Nginx) para infraestrutura própria.

---

---
