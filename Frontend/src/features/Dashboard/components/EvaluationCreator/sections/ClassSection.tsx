import { Loader2 } from "lucide-react";
import type { ClassData } from "@/lib/api";

interface ClassSectionProps {
  classes: ClassData[];
  loadingClasses: boolean;
  selectedClass: string;
  onClassChange: (classId: string) => void;
  selectedSubject: string;
}

export const ClassSection: React.FC<ClassSectionProps> = ({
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
          className="block text-sm font-semibold mb-2"
          style={{ color: "var(--text-secondary)" }}
        >
          Turma/Série <span className="text-red-500">*</span>
        </label>
        {loadingClasses ? (
          <div
            className="w-full rounded-lg border p-3 flex items-center gap-2"
            style={{
              borderColor: "var(--border-color)",
              backgroundColor: "var(--bg-accent)",
              color: "var(--text-tertiary)",
            }}
          >
            <Loader2 className="w-4 h-4 animate-spin" />
            Carregando turmas...
          </div>
        ) : (
          <select
            value={selectedClass}
            onChange={(e) => onClassChange(e.target.value)}
            className="w-full rounded-lg border p-3 focus:ring-2 outline-none transition-all"
            style={{
              borderColor: "var(--border-color)",
              backgroundColor: "var(--card-bg)",
              color: "var(--text-primary)",
            }}
          >
            <option value="">Selecione uma turma...</option>
            {classes.length > 0 ? (
              classes.map((classItem) => (
                <option key={classItem.id} value={classItem.id}>
                  {classItem.name}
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
          className="block text-sm font-semibold mb-2"
          style={{ color: "var(--text-secondary)" }}
        >
          Disciplina <span className="text-red-500">*</span>
        </label>
        {!selectedClass ? (
          <div
            className="w-full rounded-lg border p-3 text-sm flex items-center"
            style={{
              borderColor: "var(--border-color)",
              backgroundColor: "var(--bg-accent)",
            }}
          >
            <span style={{ color: "var(--text-tertiary)" }}>
              Selecione uma turma primeiro
            </span>
          </div>
        ) : (
          <div
            className="w-full rounded-lg border p-3 flex items-center"
            style={{
              borderColor: "var(--border-color)",
              backgroundColor: "var(--bg-accent)",
            }}
          >
            <span
              className="font-medium"
              style={{ color: "var(--text-primary)" }}
            >
              {selectedSubject || "Carregando..."}
            </span>
          </div>
        )}
      </div>
    </>
  );
};
