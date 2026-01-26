# CreateLessonAI Module

Módulo modularizado para geração de planos de aula com IA. Implementa arquitetura enterprise com separação clara de responsabilidades.

## 📁 Estrutura de Pastas

```
CreateLessonAI/
├── index.tsx                    # Componente principal (orquestrador)
├── types.ts                     # Tipos e interfaces TypeScript
├── constants.ts                 # Constantes e configurações
├── utils.ts                     # Funções utilitárias (validação, transformação)
├── api.ts                       # Camada de integração com API
├── __init__.ts                  # Arquivo de exportação
│
├── hooks/
│   └── useLessonForm.ts         # Custom hook para gerenciar estado do formulário
│
├── steps/                       # Componentes dos passos do fluxo
│   ├── FormStep.tsx             # Renderiza o formulário de entrada
│   ├── LoadingStep.tsx          # Exibe tela de carregamento com animação
│   ├── ErrorStep.tsx            # Exibe erros e opções de recuperação
│   └── ResultStep.tsx           # Orquestra exibição de resultados
│
├── sections/                    # Seções do formulário
│   ├── LessonInfoSection.tsx    # Informações básicas (título, matéria, série)
│   ├── LessonTypeSection.tsx    # Tipo de aula e nível de dificuldade
│   ├── ObjectivesSection.tsx    # Objetivos de aprendizado
│   ├── SettingsSection.tsx      # Configurações adicionais
│   └── CustomInstructionsSection.tsx # Instruções personalizadas
│
└── result/                      # Componentes de exibição de resultado
    ├── LessonHeader.tsx         # Cabeçalho com informações principais
    ├── BNCCSection.tsx          # Alinhamento com BNCC
    ├── ObjectivesSection.tsx    # Objetivos (resultado)
    ├── LessonPlanSection.tsx    # Plano estruturado em fases
    ├── MaterialsSection.tsx     # Materiais necessários
    ├── ActivitiesSection.tsx    # Atividades propostas
    └── ActionButtons.tsx        # Botões de ação (salvar, copiar, PDF, etc)
```

## 🏗️ Arquitetura de Camadas

A modularização segue uma arquitetura em camadas com responsabilidades bem definidas:

### 1. **Camada de Tipos** (`types.ts`)

- Define todas as interfaces e tipos TypeScript
- Garante type safety em todo o aplicativo
- Exporta: `FormData`, `GeneratedLesson`, `LessonStep`, etc.

### 2. **Camada de Configuração** (`constants.ts`)

- Centraliza URL da API, valores padrão
- Define opções e enumerações
- Armazena mensagens de erro, sucesso e carregamento
- Contém dados de fallback para resiliência

### 3. **Camada de Negócios** (`utils.ts`)

- Funções de validação de dados
- Transformação de resposta da API
- Extração de dados (objetivos, atividades, etc.)
- Mapeamento de erros para mensagens do usuário

### 4. **Camada de API** (`api.ts`)

- Interface com backend
- Trata requisições HTTP
- Aplica validação e transformação

### 5. **Camada de Estado** (`hooks/useLessonForm.ts`)

- Gerencia todo o estado do componente
- Centraliza lógica de mutação
- Fornece interface clara para componentes UI

### 6. **Camada de Apresentação**

- **Steps**: Fluxo principal (Formulário → Carregamento → Resultado)
- **Sections**: Componentes reutilizáveis do formulário
- **Result**: Componentes de exibição do resultado

## 🔄 Fluxo de Dados

```
Usuário preenche formulário
    ↓
FormStep.tsx (validação com utils.validateFormData)
    ↓
handleGenerateLesson() em index.tsx
    ↓
api.generateLesson() (com transformação)
    ↓
Sucesso: ResultStep.tsx com resultado
Erro: ErrorStep.tsx com opção de retry
```

## 💡 Padrões Implementados

### 1. **Separation of Concerns**

Cada arquivo tem uma responsabilidade única e bem definida.

### 2. **Type Safety**

Todo código é tipado com TypeScript. Nenhum `any` sem motivo válido.

### 3. **Composição de Componentes**

Componentes pequenos e reutilizáveis combinados para formar interfaces complexas.

### 4. **Custom Hooks**

Estado centralizado em `useLessonForm` com interface clara.

### 5. **Validação em Camadas**

- Formulário: Validação em tempo de digitação
- Antes de API: Validação completa
- Resposta: Validação de estrutura da API

### 6. **Tratamento de Erros**

- Erros técnicos convertidos em mensagens amigáveis
- Fallback de dados quando API retorna incompleto

## 📝 Uso do Componente

```tsx
import CreateLessonAI from "./features/Dashboard/components/CreateLessonAI";

// No seu componente pai:
const [isOpen, setIsOpen] = useState(false);

<CreateLessonAI
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  subjects={["Matemática", "Português", "Ciências"]}
  classes={["1º Ano", "2º Ano", "3º Ano"]}
  onLessonGenerated={(lesson) => {
    console.log("Aula gerada:", lesson);
    // Fazer algo com a aula
  }}
/>;
```

## 🎨 Integração com Tema

O componente usa variáveis CSS para tema:

- `--primary-color`: Cor principal
- `--text-primary`: Texto principal
- `--text-secondary`: Texto secundário
- `--bg-accent`: Fundo de destaque
- `--border-color`: Cor das bordas
- `--card-bg`: Fundo dos cards

## 🔍 Pontos-Chave de Manutenção

### Para adicionar novo campo no formulário:

1. Adicionar ao tipo `FormData` em `types.ts`
2. Adicionar ao `DEFAULT_FORM_DATA` em `constants.ts`
3. Adicionar a seção em `sections/` ou ao existente
4. Atualizar `FormStep.tsx` para incluir a seção

### Para adicionar novo tipo de resultado:

1. Adicionar propriedade ao tipo `GeneratedLesson` em `types.ts`
2. Atualizar `transformN8NResponse()` em `utils.ts` para extrair o dado
3. Criar componente em `result/` para exibir
4. Adicionar ao `ResultStep.tsx`

### Para adicionar validação:

1. Adicionar lógica a `validateFormData()` em `utils.ts`
2. Adicionar mensagem correspondente em `constants.ts` (MESSAGES.VALIDATION)

## 🚀 Performance

- Componentes pequenos para melhor tree-shaking
- useLessonForm com useCallback para evitar re-renders desnecessários
- Validação lazy (apenas antes de gerar)
- Carregamento lazy dos componentes de resultado

## 🐛 Debugging

Para debugar o componente:

1. Verificar tipos em `types.ts`
2. Validar dados com `utils.validateFormData()`
3. Ver transformação em `utils.transformN8NResponse()`
4. Checar mensagens em `constants.ts`

## 📚 Dependências

- React 18+
- TypeScript
- Tailwind CSS (para className)
- Lucide React (para ícones)
- CSS Variables para tema

## ✅ Checklist de Migração do Código Antigo

Se você está vindo de `CreateLessonPlanAI.tsx`:

- [ ] Remover importações de `CreateLessonPlanAI.tsx`
- [ ] Importar novo `CreateLessonAI` do novo caminho
- [ ] Atualizar props se necessário
- [ ] Testar fluxo completo (formulário → API → resultado)
- [ ] Testar tratamento de erros
- [ ] Verificar tema e estilos
- [ ] Remover arquivo antigo `CreateLessonPlanAI.tsx`
