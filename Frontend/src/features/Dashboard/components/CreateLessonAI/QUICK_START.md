# 🚀 Quick Start Guide

## Início Rápido - CreateLessonAI

### ✨ Instalação (0 passos - já está pronto!)

O módulo está completamente integrado. Basta importar e usar.

---

## 💡 Exemplo Básico

```tsx
import { useState } from "react";
import CreateLessonAI from "./features/Dashboard/components/CreateLessonAI";

function Dashboard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>📝 Gerar Plano de Aula</button>

      <CreateLessonAI
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onLessonGenerated={(lesson) => {
          console.log("Aula criada:", lesson);
        }}
      />
    </>
  );
}
```

---

## 📦 O que Você Obtém

**FormData** - Dados preenchidos pelo usuário:

```typescript
{
  title: string;
  subject: string;
  grade: string;
  topic: string;
  duration: string;
  objectives: string;
  studentsCount: number;
  includeActivities: boolean;
  includeMaterials: boolean;
  includeAssessment: boolean;
  customInstructions: string;
  lessonType: "presencial" | "hibrida" | "remota" | "sincrona" | "assincrona";
  difficulty: "facil" | "intermediaria" | "dificil";
}
```

**GeneratedLesson** - Resultado da IA:

```typescript
{
  title: string
  topic: string
  duration: number
  difficulty: string
  studentsCount: number
  objectives: string[]
  lessonPlan: { phase, description, duration }[]
  activities: { title, description, duration }[]
  materials: string[]
  assessment: { formative, summative }
  bnccInfo: { code, skill }[]
}
```

---

## 🔧 Exemplo Avançado com Salvamento

```tsx
import { useState } from "react";
import CreateLessonAI from "./features/Dashboard/components/CreateLessonAI";
import type { GeneratedLesson } from "./features/Dashboard/components/CreateLessonAI/types";

function Dashboard() {
  const [isOpen, setIsOpen] = useState(false);
  const [lessons, setLessons] = useState<GeneratedLesson[]>([]);

  const handleLessonGenerated = async (lesson: GeneratedLesson) => {
    // Salvar no banco de dados
    await fetch("/api/lessons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lesson),
    });

    // Adicionar à lista local
    setLessons([...lessons, lesson]);

    // Fechar modal
    setIsOpen(false);
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)}>📝 Gerar Plano de Aula</button>

      <CreateLessonAI
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        subjects={["Matemática", "Português"]}
        classes={["1º Ano", "2º Ano"]}
        onLessonGenerated={handleLessonGenerated}
      />

      {/* Listar aulas */}
      <div className="lessons-list">
        {lessons.map((lesson) => (
          <div key={lesson.title} className="lesson-card">
            <h3>{lesson.title}</h3>
            <p>{lesson.topic}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Dashboard;
```

---

## 🎨 Com Tema Customizado

```tsx
<CreateLessonAI
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  // Tema é aplicado via CSS variables
  // Defina em seu CSS global:
/>

/* Seu CSS global */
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

/* Para dark mode */
@media (prefers-color-scheme: dark) {
  :root {
    --primary-color: #60a5fa;
    --text-primary: #f9fafb;
    --text-secondary: #d1d5db;
    --text-tertiary: #9ca3af;
    --bg-accent: #1f2937;
    --border-color: #374151;
    --card-bg: #111827;
    --input-bg: #1f2937;
  }
}
```

---

## ✅ Props

| Prop                | Tipo                              | Obrigatório | Padrão                                                           |
| ------------------- | --------------------------------- | ----------- | ---------------------------------------------------------------- |
| `isOpen`            | boolean                           | ✅          | -                                                                |
| `onClose`           | () => void                        | ✅          | -                                                                |
| `subjects`          | string[]                          | ❌          | ['Matemática', 'Português', 'Ciências', 'História', 'Geografia'] |
| `classes`           | string[]                          | ❌          | ['1º Ano', '2º Ano', '3º Ano', '4º Ano', '5º Ano']               |
| `onLessonGenerated` | (lesson: GeneratedLesson) => void | ❌          | undefined                                                        |

---

## 🔥 Recursos

✅ Formulário intuitivo
✅ Validação automática
✅ Integração com IA (N8N)
✅ Carregamento com animações
✅ Tratamento de erros
✅ Copiar para clipboard
✅ Download em PDF
✅ Gerar novamente
✅ Tema responsivo
✅ 100% TypeScript

---

## 📚 Documentação

- **README.md** - Visão geral completa
- **RESTRUCTURING_SUMMARY.md** - Arquitetura detalhada
- **MIGRATION_GUIDE.md** - Como migrar do componente antigo

---

## 🆘 Troubleshooting

**Q: Modal não abre?**
A: Verifique se `isOpen={true}` está sendo passado.

**Q: Tema não aplica?**
A: Certifique-se de que CSS variables estão definidas no `:root`.

**Q: Botões não funcionam?**
A: Verifique se `onLessonGenerated` callback está implementado.

**Q: API retorna erro?**
A: Verifique URL em `constants.ts` e se backend está rodando.

---

## 🚀 Performance

- Modal é lazy loaded
- Re-renders otimizados com useCallback
- Componentes pequenos para better tree-shaking
- Sem dependências pesadas

---

**✨ Pronto para usar!**

Qualquer dúvida, leia a documentação completa em `README.md`.
