# EvaluationCreator - Estrutura Modular

## 📋 Visão Geral

Este é um componente React refatorado para criar e visualizar avaliações educacionais com suporte a geração por IA e exportação em PDF profissional no formato A4.

## 📁 Estrutura de Arquivos

```
EvaluationCreator/
├── index.tsx                    # Componente principal (ponto de entrada)
├── types.ts                     # Tipos e interfaces TypeScript
├── constants.ts                 # Constantes e configurações
├── utils.ts                     # Funções utilitárias
├── api.ts                       # Funções de chamadas à API
│
├── hooks/                       # Custom React Hooks
│   ├── useEvaluationForm.ts    # Gerenciamento do formulário
│   ├── useUserData.ts          # Busca dados do usuário
│   └── useClassesData.ts       # Busca turmas da escola
│
├── pdf/                         # Geração e renderização de PDF
│   ├── PDFGenerator.ts         # Gera HTML da prova
│   ├── PDFRenderer.tsx         # Renderiza e baixa o PDF
│   └── PDFStyles.ts            # Estilos CSS para impressão
│
├── layout/                      # Componentes de layout
│   ├── ModalHeader.tsx         # Cabeçalho do modal
│   ├── ModalLayout.tsx         # Layout principal do modal
│   └── StepIndicator.tsx       # (Opcional) Indicador de passos
│
├── steps/                       # Passos da interface
│   ├── FormStep.tsx            # Formulário de criação
│   └── PreviewStep.tsx         # Pré-visualização da prova
│
├── sections/                    # Seções do formulário
│   ├── SchoolInfoSection.tsx   # Informações da escola
│   ├── EvaluationInfoSection.tsx # Dados da avaliação
│   ├── ClassSection.tsx        # Seleção de turma/disciplina
│   ├── EvaluationTypeSection.tsx # Tipos de avaliação
│   └── ActionsSection.tsx      # Botões de ação
│
└── preview/                     # Componentes da pré-visualização
    ├── PreviewHeader.tsx       # Cabeçalho da prova
    ├── EvaluationHeader.tsx    # Título da avaliação
    ├── InstructionsSection.tsx # Instruções
    ├── ObjectiveQuestions.tsx  # Questões objetivas
    ├── EssayQuestions.tsx      # Questões dissertativas
    ├── QuestionsSection.tsx    # (Opcional) Container geral
    └── FooterSection.tsx       # Rodapé com BNCC
```

## 🚀 Como Usar

### Importação

```tsx
import EvaluationCreator from "@/features/Dashboard/components/EvaluationCreator";

// No seu componente
<EvaluationCreator onClose={() => setShowModal(false)} />;
```

### Props

| Prop      | Tipo         | Descrição                            |
| --------- | ------------ | ------------------------------------ |
| `onClose` | `() => void` | Callback disparado ao fechar o modal |

## 🔧 Funcionamento

### Fluxo de Dados

1. **Inicialização**
   - Carrega dados do usuário via API
   - Busca turmas da escola ativa
   - Carrega estilos de impressão

2. **Formulário**
   - Usuário preenche dados da avaliação
   - Disciplina é auto-preenchida ao selecionar turma
   - Valida campos obrigatórios

3. **Geração**
   - Envia dados ao webhook N8N
   - IA gera conteúdo da prova
   - Transição para preview

4. **Pré-visualização**
   - Exibe prova formatada em A4
   - Oferece opção de baixar PDF
   - Permite voltar para editar

### Estados (Steps)

- **"form"**: Tela de entrada de dados
- **"preview"**: Visualização da prova gerada

## 📦 Dependências

- `react` (≥18)
- `lucide-react` (para ícones)
- `tailwindcss` (para estilos)
- Contextos: `AuthContext`, `SchoolProfileContext`
- APIs: `getClasses` do módulo `@/lib/api/classes`

## 🎨 Customização

### Tipos de Avaliação

Edite em `constants.ts`:

```tsx
export const EVALUATION_TYPES = [
  { id: "monthly_exam", label: "Prova Mensal", icon: FileText },
  // Adicione novos tipos aqui
];
```

### Estilos CSS

Todos os estilos são baseados em Tailwind CSS. Para customizar cores, edite as classes `text-indigo-*`, `bg-indigo-*`, etc.

### Estilos de Impressão

Edite `pdf/PDFStyles.ts` para alterar aparência do PDF:

```tsx
export const PDF_STYLES = `
  @media print {
    /* Seus estilos aqui */
  }
`;
```

## 📱 Responsividade

- ✅ Desktop (otimizado para 1920px+)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (320px - 768px)
- ✅ Tema claro/escuro (detecção automática)

## 🔐 Segurança

- Validação de campos antes de enviar à IA
- Sanitização de dados do usuário
- Proteção de rotas com autenticação

## 🐛 Troubleshooting

### PDF não abre

- Verifique se pop-ups estão permitidos no navegador
- Confirme que o browser suporta `window.open()`

### Turmas não carregam

- Verifique autenticação do usuário
- Confirme que `activeProfile?.id` está definido
- Verifique chamada à API em `useClassesData`

### Conteúdo da IA vazio

- Valide que o webhook N8N está acessível
- Confirme estrutura de resposta em `api.ts`
- Verifique logs no console do navegador

## 📝 Notas de Desenvolvimento

- **Performance**: Hooks customizados usam `useCallback` para evitar re-renders desnecessários
- **Acessibilidade**: Todos os inputs possuem labels e controle de foco
- **Manutenibilidade**: Código separado por responsabilidade (separação de conceitos)
- **Testabilidade**: Cada componente é pequeno e pode ser testado isoladamente

## 🔄 Versão Anterior

O arquivo `EvaluationActivityCreator.tsx` mantém apenas uma re-exportação para compatibilidade com importações existentes.

## 📚 Recursos Adicionais

- [Documentação Tailwind CSS](https://tailwindcss.com)
- [Documentação React Hooks](https://react.dev/reference/react/hooks)
- [Lucide Icons](https://lucide.dev)
