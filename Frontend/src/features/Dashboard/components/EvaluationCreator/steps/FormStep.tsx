import type { FormData, EvaluationType_Option, UserData } from "../types";
import { SchoolInfoSection } from "../sections/SchoolInfoSection";
import { EvaluationInfoSection } from "../sections/EvaluationInfoSection";
import { ClassSection } from "../sections/ClassSection";
import { EvaluationTypeSection } from "../sections/EvaluationTypeSection";
import { ActionsSection } from "../sections/ActionsSection";
import type { ClassData } from "../../../../../lib/api/types";

interface FormStepProps {
  isDark: boolean;
  formData: FormData;
  onFormChange: (field: keyof FormData, value: string) => void;
  userData: UserData | null;
  loadingUser: boolean;
  classes: ClassData[];
  loadingClasses: boolean;
  activeProfile: any;
  evaluationTypes: EvaluationType_Option[];
  isGenerating: boolean;
  error: string;
  onGenerate: () => void;
}

export const FormStep: React.FC<FormStepProps> = ({
  isDark,
  formData,
  onFormChange,
  userData,
  loadingUser,
  classes,
  loadingClasses,
  activeProfile,
  evaluationTypes,
  isGenerating,
  error,
  onGenerate,
}) => {
  const isFormValid =
    !!formData.title && !!formData.subject && !!formData.class;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
      <SchoolInfoSection
        isDark={isDark}
        activeProfile={activeProfile}
        userData={userData}
        loadingUser={loadingUser}
        professorName={formData.professorName}
        onProfessorNameChange={(value) => onFormChange("professorName", value)}
      />

      <EvaluationInfoSection
        isDark={isDark}
        title={formData.title}
        weight={formData.weight}
        dueDate={formData.dueDate}
        onTitleChange={(value) => onFormChange("title", value)}
        onWeightChange={(value) => onFormChange("weight", value)}
        onDateChange={(value) => onFormChange("dueDate", value)}
      />

      <ClassSection
        isDark={isDark}
        classes={classes}
        loadingClasses={loadingClasses}
        selectedClass={formData.class}
        onClassChange={(value) => onFormChange("class", value)}
        selectedSubject={formData.subject}
      />

      <EvaluationTypeSection
        isDark={isDark}
        selectedType={formData.type}
        evaluationTypes={evaluationTypes}
        onTypeChange={(value) => onFormChange("type", value)}
      />

      <ActionsSection
        isDark={isDark}
        isGenerating={isGenerating}
        isFormValid={isFormValid}
        error={error}
        onGenerateClick={onGenerate}
      />
    </div>
  );
};
