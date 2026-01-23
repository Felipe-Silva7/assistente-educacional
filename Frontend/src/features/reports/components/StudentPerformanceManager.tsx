import { useState, useEffect } from "react";
import {
  Search,
  User,
  BookOpen,
  ArrowRight,
  ChevronLeft,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Award,
} from "lucide-react";
import type { Student } from "../../turmas/components/StudentsManager";

interface ActivitySummary {
  id: string;
  title: string;
  class: string;
  completed: boolean;
  score?: string;
}

interface StudentPerformance extends Student {
  activitiesCompleted: number;
  totalActivities: number;
  averageScore: number;
  activities: ActivitySummary[];
}

const CLASSES = ["9º Ano A", "9º Ano B", "8º Ano B", "7º Ano C"];

// Mock students data (In a real app, from API)
const MOCK_STUDENTS: Student[] = [
  { id: "s1", name: "Ana Silva", email: "ana.silva@escola.com" },
  { id: "s2", name: "Bruno Oliveira", email: "bruno.oliveira@escola.com" },
  { id: "s3", name: "Carla Santos", email: "carla.santos@escola.com" },
  { id: "s4", name: "Diego Pereira", email: "diego.pereira@escola.com" },
  { id: "s5", name: "Elena Ramos", email: "elena.ramos@escola.com" },
  { id: "s6", name: "Felipe Costa", email: "felipe.costa@escola.com" },
];

export default function StudentPerformanceManager() {
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] =
    useState<StudentPerformance | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [performanceData, setPerformanceData] = useState<StudentPerformance[]>(
    [],
  );

  useEffect(() => {
    if (selectedClass) {
      // Simulate fetching activities for this class from localStorage/Mock
      // In a real app, we'd fetch activities assigned to this class
      const mockActivities = [
        { id: "1", title: "Prova de Geometria", class: "9º Ano A" },
        { id: "2", title: "Trabalho de Frações", class: "9º Ano A" },
        { id: "3", title: "Lição de Casa #4", class: "9º Ano A" },
      ].filter(
        (a) => a.class === selectedClass || selectedClass === "9º Ano A",
      ); // Lazy filter for demo

      const studentsWithPerformance: StudentPerformance[] = MOCK_STUDENTS.map(
        (student) => {
          const studentActivities: ActivitySummary[] = mockActivities.map(
            (activity) => {
              const checkins = JSON.parse(
                localStorage.getItem(`checkin-${activity.id}`) || "[]",
              );
              const record = checkins.find(
                (c: any) => c.studentId === student.id,
              );

              return {
                id: activity.id,
                title: activity.title,
                class: activity.class,
                completed: record?.completed || false,
                score: record?.score || "",
              };
            },
          );

          const completedCount = studentActivities.filter(
            (a) => a.completed,
          ).length;
          const totalWithScores = studentActivities.filter((a) => {
            const val = a.score?.replace(",", ".");
            return val && !isNaN(Number(val));
          }).length;
          const totalScore = studentActivities.reduce((acc, a) => {
            const val = a.score?.replace(",", ".");
            return acc + (Number(val) || 0);
          }, 0);

          return {
            ...student,
            activitiesCompleted: completedCount,
            totalActivities: studentActivities.length,
            averageScore:
              totalWithScores > 0 ? totalScore / totalWithScores : 0,
            activities: studentActivities,
          };
        },
      );

      setPerformanceData(studentsWithPerformance);
    }
  }, [selectedClass]);

  const filteredData = performanceData.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (selectedStudent) {
    return (
      <div className="bg-(--card-bg) rounded-xl shadow-sm border border-(--border-color) min-h-[600px] flex flex-col">
        <div className="p-6 border-b border-(--border-color) flex items-center gap-4">
          <button
            onClick={() => setSelectedStudent(null)}
            className="p-2 hover:bg-(--bg-accent) rounded-full transition text-(--text-tertiary)"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-(--text-primary)">
              Situação do Aluno
            </h2>
            <p className="text-sm text-(--text-tertiary)">
              {selectedStudent.name} &bull; {selectedClass}
            </p>
          </div>
        </div>

        <div className="p-6 grid md:grid-cols-3 gap-6 bg-(--bg-secondary)/30">
          <div className="bg-(--card-bg) p-6 rounded-xl border border-(--border-color) shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-(--text-tertiary)">
                Conclusão
              </span>
            </div>
            <p className="text-2xl font-bold text-(--text-primary)">
              {selectedStudent.activitiesCompleted}/
              {selectedStudent.totalActivities}
            </p>
            <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all"
                style={{
                  width: `${(selectedStudent.activitiesCompleted / selectedStudent.totalActivities) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          <div className="bg-(--card-bg) p-6 rounded-xl border border-(--border-color) shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-green-50 dark:bg-green-900/20 flex items-center justify-center">
                <Award className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm font-medium text-(--text-tertiary)">
                Média Geral
              </span>
            </div>
            <p className="text-2xl font-bold text-(--text-primary)">
              {selectedStudent.averageScore.toFixed(1)}
            </p>
            <p className="text-xs text-(--text-tertiary) mt-1">
              Baseado em atividades com nota
            </p>
          </div>

          <div className="bg-(--card-bg) p-6 rounded-xl border border-(--border-color) shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-orange-600 rotate-90" />
              </div>
              <span className="text-sm font-medium text-(--text-tertiary)">
                Status
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`px-2 py-1 rounded-full text-xs font-bold ${
                  selectedStudent.averageScore >= 7
                    ? "bg-green-100 text-green-700"
                    : selectedStudent.averageScore >= 5
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                }`}
              >
                {selectedStudent.averageScore >= 7
                  ? "Excelente"
                  : selectedStudent.averageScore >= 5
                    ? "Regular"
                    : "Atenção"}
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          <h3 className="font-bold text-(--text-primary) mb-4">
            Registro de Atividades
          </h3>
          <div className="space-y-3">
            {selectedStudent.activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between p-4 border border-(--border-color) rounded-lg hover:bg-(--bg-accent) transition"
              >
                <div className="flex items-center gap-3">
                  {activity.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-(--text-tertiary)" />
                  )}
                  <div>
                    <p className="font-medium text-(--text-primary)">
                      {activity.title}
                    </p>
                    <p className="text-xs text-(--text-tertiary)">
                      {activity.completed ? "Entregue" : "Pendente"}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-(--text-primary)">
                    {activity.score || "--"}
                  </p>
                  <p className="text-[10px] text-(--text-tertiary) uppercase font-bold">
                    Nota
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-(--card-bg) rounded-xl shadow-sm border border-(--border-color) min-h-[600px] flex flex-col">
      {!selectedClass ? (
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
          <div className="w-20 h-20 bg-(--bg-accent) rounded-full flex items-center justify-center mb-6">
            <BookOpen className="w-10 h-10 text-(--text-tertiary)" />
          </div>
          <h2 className="text-2xl font-bold text-(--text-primary) mb-2">
            Análise de Desempenho
          </h2>
          <p className="text-(--text-tertiary) max-w-md mb-8">
            Selecione uma turma para visualizar a situação detalhada de cada
            aluno, incluindo atividades entregues e notas.
          </p>
          <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
            {CLASSES.map((cls) => (
              <button
                key={cls}
                onClick={() => setSelectedClass(cls)}
                className="p-6 border border-(--border-color) rounded-xl hover:border-(--primary-color) hover:bg-(--bg-accent) transition text-left group"
              >
                <p className="font-bold text-(--text-primary) group-hover:text-(--primary-color)">
                  {cls}
                </p>
                <p className="text-xs text-(--text-tertiary)">
                  Clique para analisar
                </p>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="p-6 border-b border-(--border-color)">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedClass(null)}
                  className="p-2 hover:bg-(--bg-accent) rounded-full transition text-(--text-tertiary)"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div>
                  <h2 className="text-xl font-bold text-(--text-primary)">
                    Desempenho da Turma
                  </h2>
                  <p className="text-sm text-(--text-tertiary)">
                    {selectedClass}
                  </p>
                </div>
              </div>
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-(--text-tertiary)" />
                <input
                  type="text"
                  placeholder="Buscar aluno..."
                  className="w-full pl-9 pr-4 py-2 border border-(--border-color) rounded-lg bg-(--input-bg) text-(--text-primary) outline-none focus:ring-2 focus:ring-(--primary-color)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-4 px-4 py-2 text-xs font-bold text-(--text-tertiary) uppercase tracking-wider">
              <div className="col-span-2">Aluno</div>
              <div className="text-center">Atividades</div>
              <div className="text-right">Média</div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredData.map((student) => (
              <div
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className="grid grid-cols-4 items-center px-6 py-4 border-b border-(--border-color) hover:bg-(--bg-accent) transition cursor-pointer group"
              >
                <div className="col-span-2 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-(--bg-secondary) flex items-center justify-center text-(--text-secondary) group-hover:bg-(--card-bg)">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-(--text-primary)">
                      {student.name}
                    </p>
                    <p className="text-xs text-(--text-tertiary)">
                      {student.email}
                    </p>
                  </div>
                </div>
                <div className="text-center">
                  <span className="text-sm font-semibold text-(--text-primary)">
                    {student.activitiesCompleted}/{student.totalActivities}
                  </span>
                  <div className="w-16 bg-gray-200 dark:bg-gray-700 h-1.5 rounded-full mx-auto mt-1">
                    <div
                      className="h-full bg-green-500 rounded-full"
                      style={{
                        width: `${(student.activitiesCompleted / student.totalActivities) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-3 text-right">
                  <p
                    className={`font-bold ${
                      student.averageScore >= 7
                        ? "text-green-600"
                        : student.averageScore >= 5
                          ? "text-yellow-600"
                          : "text-red-500"
                    }`}
                  >
                    {student.averageScore > 0
                      ? student.averageScore.toFixed(1)
                      : "--"}
                  </p>
                  <ArrowRight className="w-4 h-4 text-(--text-tertiary) opacity-0 group-hover:opacity-100 transition" />
                </div>
              </div>
            ))}

            {filteredData.length === 0 && (
              <div className="p-20 text-center text-(--text-tertiary)">
                Nenhum aluno encontrado para "{searchTerm}"
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
