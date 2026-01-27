import { Loader2 } from "lucide-react";
import type { ClassData } from "@/lib/api";

interface ClassSectionProps {
  isDark: boolean;
  classes: ClassData[];
  loadingClasses: boolean;
  selectedClass: string;
  onClassChange: (classId: string) => void;
  selectedSubject: string;
}

export const ClassSection: React.FC<ClassSectionProps> = ({
  isDark,
  classes,
  loadingClasses,
  selectedClass,
  onClassChange,
  selectedSubject,
}) => {
  return (
    <>
      <div>
        <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
          Turma/Série <span className="text-red-500">*</span>
        </label>
        {loadingClasses ? (
          <div className="w-full rounded-lg border border-(--border-color) bg-(--bg-accent) text-(--text-tertiary) p-3 flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            Carregando turmas...
          </div>
        ) : (
          <select
            value={selectedClass}
            onChange={(e) => onClassChange(e.target.value)}
            className="w-full rounded-lg border border-(--border-color) bg-(--card-bg) text-(--text-primary) p-3 focus:ring-2 focus:ring-(--primary-color) outline-none transition-all cursor-pointer"
          >
            <option value="">Selecione uma turma...</option>
            {classes.length > 0 ? (
              classes.map((classItem) => (
                <option key={classItem.id} value={classItem.id}>
                  {classItem.name}
                  {classItem.school_level && ` - ${classItem.school_level}`}
                </option>
              ))
            ) : (
              <option disabled>Nenhuma turma disponível</option>
            )}
          </select>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-(--text-secondary) mb-2">
          Disciplina <span className="text-red-500">*</span>
        </label>
        {!selectedClass ? (
          <div className="w-full rounded-lg border border-(--border-color) bg-(--bg-accent) p-3 text-sm flex items-center">
            <span className="text-(--text-tertiary)">
              Selecione uma turma primeiro
            </span>
          </div>
        ) : (
          <div className="w-full rounded-lg border border-(--border-color) bg-(--bg-accent) p-3 flex items-center">
            <span className="font-medium text-(--text-primary)">
              {selectedSubject || "Carregando..."}
            </span>
          </div>
        )}
      </div>
    </>
  );
};
