/\*\*

- 🔍 VALIDAÇÃO DE IMPORTS - EvaluationCreator
-
- Este arquivo contém todos os imports e exports corretos
- para usar o componente EvaluationCreator refatorado.
  \*/

// ✅ IMPORT PADRÃO (RECOMENDADO)
// ================================
import EvaluationCreator from '@/features/Dashboard/components/EvaluationCreator';

// Usar como:
// <EvaluationCreator onClose={() => setOpen(false)} />

// ✅ IMPORTS DE TIPOS
// ================================
import type {
Step,
UserData,
FormData,
EvaluationType,
GeneratedContent,
} from '@/features/Dashboard/components/EvaluationCreator/types';

// Usar como:
// const formData: FormData = { /_ ... _/ };

// ✅ IMPORTS DE HOOKS (para reutilizar em outros componentes)
// ================================
import { useEvaluationForm } from '@/features/Dashboard/components/EvaluationCreator/hooks/useEvaluationForm';
import { useUserData } from '@/features/Dashboard/components/EvaluationCreator/hooks/useUserData';
import { useClassesData } from '@/features/Dashboard/components/EvaluationCreator/hooks/useClassesData';

// Usar como:
// const { formData, updateField } = useEvaluationForm();

// ✅ IMPORTS DE UTILITÁRIOS
// ================================
import {
formatDate,
getEvaluationTypeLabel,
validateFormData,
buildN8nPayload,
} from '@/features/Dashboard/components/EvaluationCreator/utils';

// Usar como:
// if (validateFormData(formData)) { /_ ... _/ }

// ✅ IMPORTS DE CONSTANTES
// ================================
import {
EVALUATION_TYPES,
INITIAL_FORM_DATA,
N8N_WEBHOOK_URL,
} from '@/features/Dashboard/components/EvaluationCreator/constants';

// Usar como:
// EVALUATION_TYPES.forEach(type => console.log(type.label));

// ✅ IMPORTS DE APIs
// ================================
import {
fetchUserData,
generateProvaWithAI,
} from '@/features/Dashboard/components/EvaluationCreator/api';

// Usar como:
// const userData = await fetchUserData(token);

// ✅ IMPORTS DE PDF
// ================================
import {
injectPrintStyles,
generateProvaHTML,
downloadProvaAsPDF,
printProva,
} from '@/features/Dashboard/components/EvaluationCreator/pdf';

// Usar como:
// downloadProvaAsPDF(formData, content, userData);

// ✅ IMPORTS DE COMPONENTES INDIVIDUAIS (se necessário)
// ================================
import { ModalHeader } from '@/features/Dashboard/components/EvaluationCreator/layout/ModalHeader';
import { FormStep } from '@/features/Dashboard/components/EvaluationCreator/steps/FormStep';
import { PreviewStep } from '@/features/Dashboard/components/EvaluationCreator/steps/PreviewStep';

// Usar como:
// <FormStep {...props} />

// ✅ COMPATIBILIDADE (forma antiga - ainda funciona)
// ================================
import EvaluationCreatorOld from '@/features/Dashboard/components/EvaluationActivityCreator';

// Isto aponta para o novo componente automaticamente

// ✅ EXEMPLOS DE USO
// ================================

// 1. USO BÁSICO
// ============
function Dashboard() {
const [isOpen, setIsOpen] = useState(false);

return (
<>
<button onClick={() => setIsOpen(true)}>Criar Avaliação</button>
{isOpen && <EvaluationCreator onClose={() => setIsOpen(false)} />}
</>
);
}

// 2. COM TIPOS
// ============
function AvaliationForm() {
const formData: FormData = {
title: "Prova de Matemática",
subject: "Matemática",
class: "8º A",
type: "monthly_exam",
weight: "10.0",
dueDate: "2026-01-30",
professorName: "João Silva",
schoolName: "Escola X",
};

return <div>{formData.title}</div>;
}

// 3. USANDO HOOKS
// ===============
function MyComponent() {
const { formData, updateField } = useEvaluationForm();

return (
<input
value={formData.title}
onChange={(e) => updateField("title", e.target.value)}
/>
);
}

// 4. VALIDAÇÃO
// =============
function ValidateForm(formData: FormData) {
if (!validateFormData(formData)) {
console.error("Formulário inválido");
return false;
}
return true;
}

// 5. GERAÇÃO DE PDF
// =================
async function GeratePDF() {
const formData: FormData = { /_ ... _/ };
const content: GeneratedContent = await generateProvaWithAI(formData);
const userData: UserData = await fetchUserData(token);

downloadProvaAsPDF(formData, content, userData);
}

// ✅ CHECKLIST DE IMPORTS
// ================================
/_
[ ] Componente principal importado?
[ ] Tipos importados corretamente?
[ ] Hooks customizados importados se necessário?
[ ] Constantes importadas?
[ ] Funções de API importadas?
[ ] Utilitários importados?
[ ] Caminhos dos imports corretos?
[ ] Componente renderizado corretamente?
[ ] Props passadas corretamente?
[ ] Callbacks definidos?
[ ] Tipos verificados?
_/

export { /_ re-export conforme necessário _/ };
