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
        <label
          className={`block text-sm font-semibold ${
            isDark ? "text-gray-300" : "text-gray-700"
          } mb-2`}
        >
          Turma/Série <span className="text-red-500">*</span>
        </label>
        {loadingClasses ? (
          <div
            className={`w-full rounded-lg border ${
              isDark
                ? "border-gray-700 bg-gray-700/50 text-gray-400"
                : "border-gray-300 bg-gray-100 text-gray-500"
            } p-3 flex items-center gap-2`}
          >
            <Loader2 className="w-4 h-4 animate-spin" />
            Carregando turmas...
          </div>
        ) : (
          <select
            value={selectedClass}
            onChange={(e) => onClassChange(e.target.value)}
            className={`w-full rounded-lg border ${
              isDark
                ? "border-gray-700 bg-gray-700/50 text-gray-100 focus:ring-indigo-400"
                : "border-gray-300 bg-white text-gray-900 focus:ring-indigo-500"
            } p-3 focus:ring-2 outline-none`}
          >
            <option value="">Selecione uma turma...</option>
            {classes.length > 0 ? (
              classes.map((classItem) => (
                <option key={classItem.id} value={classItem.id}>
                  {classItem.name}
                  {classItem.level && ` - ${classItem.level}`}
                </option>
              ))
            ) : (
              <option disabled>Nenhuma turma disponível</option>
            )}
          </select>
        )}
      </div>

      <div>
        <label
          className={`block text-sm font-semibold ${
            isDark ? "text-gray-300" : "text-gray-700"
          } mb-2`}
        >
          Disciplina <span className="text-red-500">*</span>
        </label>
        {!selectedClass ? (
          <div
            className={`w-full rounded-lg border ${
              isDark
                ? "border-gray-700 bg-gray-700/50 text-gray-400"
                : "border-gray-300 bg-gray-100 text-gray-500"
            } p-3 text-sm flex items-center`}
          >
            <span className={isDark ? "text-gray-400" : "text-gray-500"}>
              Selecione uma turma primeiro
            </span>
          </div>
        ) : (
          <div
            className={`w-full rounded-lg border ${
              isDark
                ? "border-gray-700 bg-gray-700/50 text-gray-200"
                : "border-gray-300 bg-gray-50 text-gray-900"
            } p-3 flex items-center`}
          >
            <span className="font-medium">
              {selectedSubject || "Carregando..."}
            </span>
          </div>
        )}
      </div>
    </>
  );
};
