# CreateSlidesAI - Componente Modularizado

## 📋 Visão Geral

CreateSlidesAI é um componente React modularizado para criar apresentações de slides usando inteligência artificial. A estrutura foi refatorada para melhor modularidade, reutilização de código e manutenibilidade.

## 🗂️ Estrutura de Diretórios

```
CreateSlidesAI/
├── index.tsx                    # Componente principal (orquestrador)
├── types.ts                     # Tipos e interfaces TypeScript
├── constants.ts                 # Constantes e opções
├── utils.ts                     # Funções utilitárias
├── api.ts                       # Funções de API e storage
├── __init__.ts                  # Índice central de exports
│
├── hooks/                       # Custom Hooks
│   ├── useSlidesForm.ts         # Gerenciamento de estado do formulário
│   ├── useSlidesStorage.ts      # Gerenciamento de armazenamento
│   └── index.ts                 # Exports
│
├── SlideTemplates/              # Templates e renderizador de slides
│   ├── index.ts                 # Configurações dos templates
│   ├── SlideRenderer.tsx        # Componente renderizador
│   └── templateConfigs.ts       # Configurações específicas (futuro)
│
├── steps/                       # Componentes dos passos (step-based UI)
│   ├── FormStep.tsx             # Formulário de entrada
│   ├── LoadingStep.tsx          # Tela de carregamento
│   ├── ResultStep.tsx           # Resultado e pré-visualização
│   └── SavedStep.tsx            # Visualização de apresentações salvas
│
├── sections/                    # Seções do formulário
│   ├── BasicInfoSection.tsx     # Informações básicas
│   ├── SlideStyleSection.tsx    # Seleção de estilo
│   ├── ColorSchemeSection.tsx   # Seleção de cores
│   ├── SlideOptionsSection.tsx  # Opções de slides
│   └── CustomInstructionsSection.tsx # Instruções personalizadas
│
└── result/                      # Componentes de resultado
    ├── HeaderSection.tsx        # Cabeçalho do resultado
    ├── SlidePreviewSection.tsx  # Pré-visualização do slide
    ├── SlideThumbnails.tsx      # Miniaturas dos slides
    ├── StructureSection.tsx     # Estrutura da apresentação
    ├── ResourcesSection.tsx     # Recursos visuais
    ├── TipsSection.tsx          # Dicas de apresentação
    └── ActionButtons.tsx        # Botões de ação
```

## 🔧 Tipos Principais

### CreateSlidesAIProps

Props do componente principal:

- `onClose?: () => void` - Callback ao fechar
- `onSave?: (slides: GeneratedSlides) => void` - Callback ao salvar
- `initialData?: Partial<FormData>` - Dados iniciais do formulário
- `classes?: string[]` - Lista de classes
- `subjects?: string[]` - Lista de matérias
- `isOpen?: boolean` - Controlar visibilidade

### FormData

Dados do formulário:

- `title: string` - Título da apresentação
- `subject: string` - Matéria/Área
- `topic: string` - Tópico principal
- `audience: string` - Público-alvo
- `slideStyle: SlideStyle` - Estilo dos slides
- `colorScheme: ColorScheme` - Esquema de cores
- `slideCount: SlideCount` - Número de slides
- `includeImages: boolean` - Incluir imagens
- `includeDiagrams: boolean` - Incluir diagramas
- `includeExamples: boolean` - Incluir exemplos
- `includeSummary: boolean` - Incluir resumo
- `customInstructions: string` - Instruções personalizadas

### GeneratedSlides

Estrutura da apresentação gerada:

- `id: string` - ID único
- `title: string` - Título
- `slides: Slide[]` - Array de slides
- `structure: StructureSection[]` - Estrutura da apresentação
- `visualResources: string[]` - Recursos visuais
- `presentationTips: string[]` - Dicas
- `createdAt: string` - Data de criação
- `aiGenerated: boolean` - Flag de geração com IA

## 🎨 Estilos Disponíveis

### SlideStyle

- `minimal` - Limpo e focado
- `educational` - Amigável e dinâmico
- `corporate` - Profissional e formal
- `creative` - Inovador e colorido
- `data-driven` - Com gráficos e números

### ColorScheme

- `blue` - Azul (#1967d2)
- `green` - Verde (#188038)
- `purple` - Roxo (#9334e6)
- `red` - Vermelho (#d93025)
- `dark` - Escuro (#202124)

## 🚀 Como Usar

### Importação Básica

```tsx
import CreateSlidesAI from "./components/CreateSlidesAI";

// Ou importar tipos e utilitários específicos
import {
  CreateSlidesAI,
  type GeneratedSlides,
  getSlideColor,
} from "./components/CreateSlidesAI";
```

### Uso no Dashboard

```tsx
<CreateSlidesAI
  isOpen={showCreateSlides}
  onClose={() => setShowCreateSlides(false)}
  onSave={(slides) => handleSavePresentations(slides)}
  subjects={schoolSubjects}
  classes={schoolClasses}
  initialData={{
    subject: selectedSubject,
    topic: selectedTopic,
  }}
/>
```

## 📝 Hooks Disponíveis

### useSlidesForm

Gerencia estado do formulário:

```tsx
const { step, setStep, formData, updateFormData, resetForm, setInitialData } =
  useSlidesForm();
```

### useSlidesStorage

Gerencia armazenamento de apresentações:

```tsx
const {
  savedPresentations,
  isLoading,
  savePresentation,
  deletePresentation,
  loadPresentations,
} = useSlidesStorage();
```

## 🔌 API

### generateSlides(formData)

Gera slides via N8N webhook:

```tsx
const generatedSlides = await generateSlides(formData);
```

### savePresentationToStorage(key, data)

Salva apresentação no storage local:

```tsx
await savePresentationToStorage(`presentation:${id}`, presentation);
```

### loadPresentationsFromStorage()

Carrega apresentações salvas:

```tsx
const presentations = await loadPresentationsFromStorage();
```

## 🛠️ Utilitários

- `getSlideColor(colorScheme)` - Obter cor primária
- `getSlideBgColor(colorScheme)` - Obter cor de fundo
- `normalizeN8nResponse(raw)` - Normalizar resposta da API
- `validateFormData(data)` - Validar dados do formulário
- `formatSlideContent(content)` - Formatar conteúdo do slide

## 📱 Componentes Comuns

Componentes reutilizáveis em `components/common/`:

- `ModalLayout` - Layout padrão para modais
- `LoadingSpinner` - Spinner de carregamento
- `IconButton` - Botão com ícone

## 🔄 Fluxo de Dados

1. **FormStep** → Usuário preenche formulário
2. **LoadingStep** → API gera slides (N8N)
3. **ResultStep** → Exibe resultado com pré-visualização
4. **SavedStep** → Gerencia apresentações salvas

## 📦 Tipos de Dados

Todos os tipos estão centralizados em `types.ts`:

- `Slide` - Estrutura individual de slide
- `GeneratedSlides` - Apresentação completa
- `FormData` - Dados do formulário
- `SlideStyle` - Tipos de estilo
- `ColorScheme` - Esquemas de cores
- `SlidesStep` - Estados do componente

## ✨ Características

✅ Modularização completa
✅ TypeScript com tipos precisos
✅ Hooks customizados reutilizáveis
✅ Componentes pequenos e focados
✅ Fácil de testar
✅ Fácil de estender
✅ Separação de concerns
✅ Componentes comuns reutilizáveis

## 🚦 Próximos Passos

- [ ] Implementar download de PDF/PPTX
- [ ] Adicionar mais templates de slides
- [ ] Melhorar pré-visualização de slides
- [ ] Adicionar suporte a edição de slides
- [ ] Implementar cache de apresentações
- [ ] Adicionar análise de qualidade
- [ ] Criar testes unitários
- [ ] Adicionar integração com Google Slides
