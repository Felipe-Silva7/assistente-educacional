# 🔄 Migration Guide - CreateLessonAI

Guia passo a passo para migrar de `CreateLessonPlanAI` para o novo módulo modularizado `CreateLessonAI`.

---

## 🎯 Visão Geral

- **Locação Antiga**: `Frontend/src/features/Dashboard/components/CreateLessonPlanAI.tsx`
- **Locação Nova**: `Frontend/src/features/Dashboard/components/CreateLessonAI/index.tsx`
- **Compatibilidade**: 95%+ - Interface praticamente idêntica
- **Tempo de Migração**: ~5 minutos

---

## 📋 Checklist de Migração

### Passo 1: Encontrar e Atualizar Importações

**Localize todos os arquivos que importam o componente antigo:**

```bash
# Terminal - procure por importações
grep -r "CreateLessonPlanAI" Frontend/src/
```

**Arquivos que provavelmente precisam de update:**

```
Frontend/src/features/Dashboard/Dashboard.tsx
Frontend/src/features/Dashboard/components/Dashboard.tsx
(qualquer arquivo que use o componente)
```

### Passo 2: Atualizar Imports

**Antes (ANTIGO):**

```tsx
import CreateLessonPlanAI from "./components/CreateLessonPlanAI";
```

**Depois (NOVO):**

```tsx
import CreateLessonAI from "./components/CreateLessonAI";
```

### Passo 3: Atualizar Nome do Componente

**Antes (ANTIGO):**

```tsx
<CreateLessonPlanAI
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  // ... props
/>
```

**Depois (NOVO):**

```tsx
<CreateLessonAI
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  // ... props (iguais!)
/>
```

### Passo 4: Verificar Props (Geralmente Idênticas)

**Props Suportados:**

| Prop                | Tipo             | Obrigatório | Descrição                      |
| ------------------- | ---------------- | ----------- | ------------------------------ |
| `isOpen`            | boolean          | ✅          | Controla visibilidade do modal |
| `onClose`           | () => void       | ✅          | Callback ao fechar             |
| `subjects`          | string[]         | ❌          | Lista de matérias              |
| `classes`           | string[]         | ❌          | Lista de séries/turmas         |
| `onLessonGenerated` | (lesson) => void | ❌          | Callback quando aula é gerada  |

**Exemplo completo:**

```tsx
<CreateLessonAI
  isOpen={showLessonModal}
  onClose={() => setShowLessonModal(false)}
  subjects={["Matemática", "Português", "Ciências", "História"]}
  classes={["1º Ano", "2º Ano", "3º Ano", "4º Ano", "5º Ano"]}
  onLessonGenerated={(lesson) => {
    console.log("Aula gerada:", lesson);
    // Salvar no banco de dados
    saveLessonToDatabase(lesson);
  }}
/>
```

### Passo 5: Teste Funcionalidades

Teste cada fluxo para garantir compatibilidade:

- [ ] Abrir modal
- [ ] Preencher formulário
- [ ] Gerar plano de aula
- [ ] Ver resultado
- [ ] Botões funcionando:
  - [ ] Salvar
  - [ ] Copiar
  - [ ] Baixar PDF
  - [ ] Gerar novamente
- [ ] Tratamento de erros:
  - [ ] Validação de campos
  - [ ] Erro de API
  - [ ] Retry funcionando
- [ ] Fechar modal

### Passo 6: Remover Componente Antigo (Opcional)

Após garantir que tudo funciona:

```bash
# Delete o arquivo antigo
rm Frontend/src/features/Dashboard/components/CreateLessonPlanAI.tsx
```

---

## 🔍 Diferenças Importantes

### Mudanças Positivas

| Aspecto                    | Antigo           | Novo                        |
| -------------------------- | ---------------- | --------------------------- |
| **Tamanho**                | 1 arquivo grande | Múltiplos arquivos pequenos |
| **Manutenibilidade**       | Difícil          | Fácil                       |
| **Testabilidade**          | Baixa            | Alta                        |
| **Documentação**           | Escassa          | Completa                    |
| **Reutilização de Código** | Nenhuma          | Alta                        |
| **Type Safety**            | Parcial          | Completo                    |

### Mudanças de Comportamento

1. **Validação**: Agora ocorre em tempo real com feedback melhor
2. **Erros**: Mensagens mais descritivas e amigáveis
3. **Loading**: Animações mais suaves
4. **Performance**: Re-renders otimizados

### API Response Handling

A transformação da resposta da API é idêntica, mas agora com:

- Validação automática de estrutura
- Fallback para dados incompletos
- Melhor tratamento de edge cases

---

## 🐛 Troubleshooting

### Problema: "Cannot find module 'CreateLessonAI'"

**Solução:**

```tsx
// Verifique o caminho exato
import CreateLessonAI from "./components/CreateLessonAI";

// Se em raiz diferente, ajuste:
import CreateLessonAI from "../Dashboard/components/CreateLessonAI";
```

### Problema: Props type errors

**Solução:**
Certifique-se de que as props coincidem com a interface:

```tsx
interface CreateLessonAIProps {
  isOpen: boolean;
  onClose: () => void;
  subjects?: string[];
  classes?: string[];
  onLessonGenerated?: (lesson: GeneratedLesson) => void;
}
```

### Problema: Tema não está sendo aplicado

**Solução:**
Verifique se o theme provider está ativo com as variáveis CSS:

```css
:root {
  --primary-color: #3b82f6;
  --text-primary: #1f2937;
  --text-secondary: #6b7280;
  --text-tertiary: #9ca3af;
  --bg-accent: #f3f4f6;
  --border-color: #e5e7eb;
  --card-bg: #ffffff;
  --input-bg: #f9fafb;
}
```

### Problema: API não está respondendo

**Verificar:**

1. Verifique se a URL da API está correta em `constants.ts`
2. Verifique se o backend está rodando
3. Verifique logs do navegador (F12)

---

## 📝 Exemplo Completo de Uso

```tsx
// Dashboard.tsx
import React, { useState } from "react";
import CreateLessonAI from "./components/CreateLessonAI";
import { GeneratedLesson } from "./components/CreateLessonAI/types";

export function Dashboard() {
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [generatedLessons, setGeneratedLessons] = useState<GeneratedLesson[]>(
    [],
  );

  const handleGenerateLessonClick = () => {
    setShowLessonModal(true);
  };

  const handleLessonGenerated = (lesson: GeneratedLesson) => {
    // Salvar a aula gerada
    setGeneratedLessons([...generatedLessons, lesson]);

    // Você pode também:
    // - Salvar no banco de dados
    // - Enviar para um serviço
    // - Atualizar UI
    console.log("Aula gerada com sucesso:", lesson);

    // Modal será fechado automaticamente
    setShowLessonModal(false);
  };

  return (
    <div>
      <button onClick={handleGenerateLessonClick} className="btn btn-primary">
        📝 Gerar Plano de Aula com IA
      </button>

      <CreateLessonAI
        isOpen={showLessonModal}
        onClose={() => setShowLessonModal(false)}
        subjects={[
          "Matemática",
          "Português",
          "Ciências",
          "História",
          "Geografia",
        ]}
        classes={["1º Ano", "2º Ano", "3º Ano", "4º Ano", "5º Ano"]}
        onLessonGenerated={handleLessonGenerated}
      />

      {/* Renderizar aulas geradas */}
      <div className="mt-8">
        <h2>Aulas Geradas ({generatedLessons.length})</h2>
        {generatedLessons.map((lesson, idx) => (
          <div key={idx} className="lesson-card">
            <h3>{lesson.title}</h3>
            <p>Tópico: {lesson.topic}</p>
            <p>Duração: {lesson.duration} minutos</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

## ✅ Verificação Final

Depois de migrar, execute este checklist:

- [ ] Código compila sem erros
- [ ] Nenhuma mensagem de warning nos imports
- [ ] Modal abre ao clicar no botão
- [ ] Formulário valida campos obrigatórios
- [ ] API é chamada quando "Gerar" é clicado
- [ ] Resultado é exibido corretamente
- [ ] Botões funcionam:
  - [ ] Salvar (callback `onLessonGenerated` é chamado)
  - [ ] Copiar (copia texto)
  - [ ] PDF (faz download)
  - [ ] Gerar Novamente (reinicia processo)
- [ ] Modal fecha ao clicar X ou Fechar
- [ ] Retry funciona após erro
- [ ] Tema está correto

---

## 🚀 Performance Tips

Após migração:

1. **Use React.memo** se o componente re-renderiza muito
2. **Verifique DevTools** para re-renders desnecessários
3. **Use código splitting** se o app é grande:
   ```tsx
   const CreateLessonAI = React.lazy(
     () => import("./components/CreateLessonAI"),
   );
   ```

---

## 📞 Support

Se encontrar problemas:

1. Verifique o `README.md` na pasta `CreateLessonAI`
2. Verifique o `RESTRUCTURING_SUMMARY.md` para entender a arquitetura
3. Revise o `types.ts` para interfaces
4. Verifique `constants.ts` para configurações
5. Debugue com `utils.ts` para validação

---

## 🎓 Aprendendo a Nova Arquitetura

Para entender melhor o novo módulo:

1. **Leia** `types.ts` - Entenda os tipos
2. **Estude** `utils.ts` - Veja como funciona validação e transformação
3. **Explore** `index.tsx` - Entenda o fluxo principal
4. **Revise** `README.md` - Leia a documentação completa

---

**✨ Pronto para migrar! A nova estrutura oferece um código mais limpo, manutenível e profissional.**
