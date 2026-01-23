import { useState, useEffect } from "react";
import { Check, X, Search, User, ClipboardCheck } from "lucide-react";
import type { Student } from "../../turmas/components/StudentsManager";

interface CheckInRecord {
  studentId: string;
  completed: boolean;
  score?: string;
}

interface ActivityCheckInProps {
  activityId: string;
  activityTitle: string;
  className: string;
  onClose: () => void;
}

export default function ActivityCheckIn({
  activityId,
  activityTitle,
  className,
  onClose,
}: ActivityCheckInProps) {
  // Mock students for the class (In a real app, this would come from a database/API)
  const [students] = useState<Student[]>([
    { id: "s1", name: "Ana Silva", email: "ana.silva@escola.com" },
    { id: "s2", name: "Bruno Oliveira", email: "bruno.oliveira@escola.com" },
    { id: "s3", name: "Carla Santos", email: "carla.santos@escola.com" },
    { id: "s4", name: "Diego Pereira", email: "diego.pereira@escola.com" },
    { id: "s5", name: "Elena Ramos", email: "elena.ramos@escola.com" },
    { id: "s6", name: "Felipe Costa", email: "felipe.costa@escola.com" },
  ]);

  const [checkIns, setCheckIns] = useState<CheckInRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Load existing check-ins from localStorage (Simulating persistence)
  useEffect(() => {
    const saved = localStorage.getItem(`checkin-${activityId}`);
    if (saved) {
      setCheckIns(JSON.parse(saved));
    } else {
      // Initialize with all uncompleted
      setCheckIns(
        students.map((s) => ({ studentId: s.id, completed: false, score: "" })),
      );
    }
  }, [activityId, students]);

  const toggleCheckIn = (studentId: string) => {
    const updated = checkIns.map((c) =>
      c.studentId === studentId ? { ...c, completed: !c.completed } : c,
    );
    setCheckIns(updated);
    saveCheckIns(updated);
  };

  const updateScore = (studentId: string, score: string) => {
    // Permite vazio
    if (score === "") {
      const updated = checkIns.map((c) =>
        c.studentId === studentId ? { ...c, score: "" } : c,
      );
      setCheckIns(updated);
      saveCheckIns(updated);
      return;
    }

    const numScore = parseFloat(score);

    // Valida se é um número e se está no intervalo 0-10
    if (!isNaN(numScore)) {
      if (numScore < 0 || numScore > 10) return;
    } else {
      return;
    }

    const updated = checkIns.map((c) =>
      c.studentId === studentId ? { ...c, score } : c,
    );
    setCheckIns(updated);
    saveCheckIns(updated);
  };

  const saveCheckIns = (data: CheckInRecord[]) => {
    localStorage.setItem(`checkin-${activityId}`, JSON.stringify(data));
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const completionCount = checkIns.filter((c) => c.completed).length;

  return (
    <div className="flex flex-col h-full bg-(--card-bg)">
      <div className="p-6 border-b border-(--border-color)">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-xl font-bold text-(--text-primary) flex items-center gap-2">
              <ClipboardCheck className="w-6 h-6 text-green-600" />
              Check-in e Notas
            </h2>
            <p className="text-sm text-(--text-tertiary)">
              {activityTitle} &bull;{" "}
              <span className="font-medium text-(--text-secondary)">
                {className}
              </span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-(--bg-accent) rounded-full transition text-(--text-tertiary)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-(--text-tertiary)" />
            <input
              type="text"
              placeholder="Buscar aluno..."
              className="w-full pl-9 pr-4 py-2 border border-(--border-color) rounded-lg bg-(--input-bg) text-(--text-primary) outline-none focus:ring-2 focus:ring-green-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="text-sm font-medium px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full">
            {completionCount} / {students.length} concluíram
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {filteredStudents.map((student) => {
          const record = checkIns.find((c) => c.studentId === student.id);
          const isCompleted = record?.completed;

          return (
            <div
              key={student.id}
              className={`flex items-center justify-between p-3 border rounded-lg transition ${
                isCompleted
                  ? "bg-green-50/50 dark:bg-green-900/10 border-green-200 dark:border-green-800"
                  : "bg-transparent border-(--border-color) hover:bg-(--bg-accent)"
              }`}
            >
              <div
                className="flex items-center gap-3 flex-1 cursor-pointer"
                onClick={() => toggleCheckIn(student.id)}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isCompleted
                      ? "bg-green-100 text-green-600"
                      : "bg-(--bg-secondary) text-(--text-secondary)"
                  }`}
                >
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p
                    className={`font-medium ${isCompleted ? "text-green-700 dark:text-green-400" : "text-(--text-primary)"}`}
                  >
                    {student.name}
                  </p>
                  <p className="text-xs text-(--text-tertiary)">
                    {student.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-(--text-tertiary) uppercase font-bold px-1">
                    Nota
                  </span>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    placeholder="--"
                    className="w-16 text-center py-1 border border-(--border-color) rounded bg-(--input-bg) text-(--text-primary) text-sm focus:ring-1 focus:ring-green-500 outline-none"
                    value={record?.score || ""}
                    onChange={(e) => updateScore(student.id, e.target.value)}
                  />
                </div>

                <div
                  onClick={() => toggleCheckIn(student.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer transition ${
                    isCompleted
                      ? "bg-green-600 border-green-600 text-white"
                      : "border-(--border-color)"
                  }`}
                >
                  {isCompleted && <Check className="w-4 h-4" />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4 bg-(--bg-secondary) border-t border-(--border-color) flex justify-end gap-3">
        <button
          onClick={onClose}
          className="px-6 py-2 bg-(--primary-color) text-white rounded-lg font-medium hover:opacity-90 transition"
        >
          Salvar e Fechar
        </button>
      </div>
    </div>
  );
}
