import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import {
  TrendingUp,
  AlertTriangle,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Search,
  User,
} from "lucide-react";
import { useAuth } from "../../../app/AuthContext";
import {
  getClasses,
  getStudents,
  getEnrollments,
  getActivities,
  getGrades,
} from "../../../lib/api";
import type { ActivityData, ActivityGradeData, ClassData, StudentData } from "../../../lib/api";
import { useSchoolProfile } from "../../../app/SchoolProfileContext";

export default function StudentPerformanceManager() {
  const { token } = useAuth();
  const { activeProfile } = useSchoolProfile();
  const [classes, setClasses] = useState<ClassData[]>([]);
  const [students, setStudents] = useState<StudentData[]>([]);
  const [activities, setActivities] = useState<ActivityData[]>([]);
  const [grades, setGrades] = useState<ActivityGradeData[]>([]);
  const [classGrades, setClassGrades] = useState<ActivityGradeData[]>([]);
  
  const [selectedClassId, setSelectedClassId] = useState<string>("");
  const [selectedStudentId, setSelectedStudentId] = useState<string>("");
  const [loading, setLoading] = useState(false);
  
  // Cache data to avoid refetching
  const [cachedData, setCachedData] = useState<{
    students: StudentData[];
    enrollments: any[];
    activities: ActivityData[];
    grades: ActivityGradeData[];
  } | null>(null);

  // Load initial classes
  useEffect(() => {
    if (token) {
        getClasses(token, activeProfile?.id).then(setClasses).catch(console.error);
    }
  }, [token, activeProfile?.id]);

  // Pre-fetch all data once when a class is selected to avoid waterfall requests
  useEffect(() => {
    if (token && selectedClassId && !cachedData) {
        setLoading(true);
        Promise.all([
            getStudents(token, activeProfile?.id),
            getEnrollments(token, activeProfile?.id),
            getActivities(token, activeProfile?.id),
            getGrades(token)
        ]).then(([allStudents, enrollments, allActivities, allGrades]) => {
            setCachedData({
              students: allStudents,
              enrollments: enrollments,
              activities: allActivities,
              grades: allGrades
            });
            setLoading(false);
        }).catch(err => {
            console.error(err);
            setLoading(false);
        });
    }
  }, [token, selectedClassId, activeProfile?.id, cachedData]);

  // Process data locally when class changes
  useEffect(() => {
    if (cachedData && selectedClassId) {
        const { students: allStudents, enrollments, activities: allActivities, grades: allGrades } = cachedData;
        
        // Filter students by class
        const classEnrollments = enrollments.filter(e => e.class_id === selectedClassId);
        const studentIds = new Set(classEnrollments.map(e => e.student_id));
        const classStudents = allStudents.filter(s => studentIds.has(s.id));
        setStudents(classStudents);
        
        // Filter activities by class
        const classActivities = allActivities.filter(a => a.class_id === selectedClassId);
        setActivities(classActivities);

        const activityIds = new Set(classActivities.map((a) => a.id));
        const classStudentIds = new Set(classStudents.map((s) => s.id));
        const scopedGrades = allGrades.filter(
          (g) => activityIds.has(g.activity_id) && classStudentIds.has(g.student_id),
        );
        setClassGrades(scopedGrades);
    } else {
        setStudents([]);
        setActivities([]);
        setClassGrades([]);
    }
  }, [selectedClassId, cachedData]);

  // Filter grades when student changes (local operation)
  useEffect(() => {
    if (cachedData && selectedStudentId) {
        const studentGrades = cachedData.grades.filter(g => g.student_id === selectedStudentId);
        setGrades(studentGrades);
    } else {
        setGrades([]);
    }
  }, [selectedStudentId, cachedData]);


  // Calculate Metrics
  const calculateMetrics = () => {
    if (!selectedStudentId || grades.length === 0) return null;

    const scores = grades.filter(g => g.score !== undefined && g.score !== null).map(g => g.score as number);
    const average = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
    
    const classAverageByActivityId = new Map<string, number>();
    const grouped: Record<string, number[]> = {};
    classGrades.forEach((g) => {
      if (g.score === undefined || g.score === null) return;
      (grouped[g.activity_id] ||= []).push(g.score as number);
    });
    Object.entries(grouped).forEach(([activityId, scores]) => {
      if (scores.length === 0) return;
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      classAverageByActivityId.set(activityId, avg);
    });

    // Performance Trend (last 5 grades)
    const performanceData = grades
        .filter(g => g.score !== undefined)
        .slice(-5)
        .map((g, i) => ({
            month: `Ativ ${i+1}`,
            nota: g.score,
            media: classAverageByActivityId.get(g.activity_id) ?? average
        }));

    // Subject Performance
    const subjectScores: Record<string, number[]> = {};
    grades.forEach(g => {
        const activity = activities.find(a => a.id === g.activity_id);
        const cls = activity ? classes.find((c) => c.id === activity.class_id) : undefined;
        const subject = activity?.subject || cls?.subject;
        if (subject && g.score !== undefined) {
            const bucket = (subjectScores[subject] ??= []);
            bucket.push(g.score as number);
        }
    });

    const subjectPerformance = Object.keys(subjectScores).map(subject => ({
        subject,
        score:
          (subjectScores[subject]?.reduce((a, b) => a + b, 0) ?? 0) /
          (subjectScores[subject]?.length ?? 1),
    }));

    return {
        average,
        attendance: Math.round((grades.filter(g => g.status === 'submitted' || g.status === 'graded').length / (activities.length || 1)) * 100),
        tasksCompleted: grades.filter(g => g.status === 'submitted' || g.status === 'graded').length,
        totalTasks: activities.length,
        performanceData,
        subjectPerformance
    };
  };

  const metrics = calculateMetrics();

  return (
    <div className="space-y-6">
      <div className="flex gap-4 mb-6">
        <select
          className="px-4 py-2 border border-(--border-color) rounded-lg bg-(--card-bg) text-(--text-primary)"
          value={selectedClassId}
          onChange={(e) => {
              setSelectedClassId(e.target.value);
              setSelectedStudentId("");
          }}
        >
          <option value="">Selecione uma turma</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <select
          className="px-4 py-2 border border-(--border-color) rounded-lg bg-(--card-bg) text-(--text-primary)"
          value={selectedStudentId}
          onChange={(e) => setSelectedStudentId(e.target.value)}
          disabled={!selectedClassId}
        >
          <option value="">Selecione um aluno</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>{s.full_name}</option>
          ))}
        </select>
      </div>

      {!selectedStudentId ? (
        <div className="text-center py-20 text-(--text-tertiary)">
            <User className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p>Selecione uma turma e um aluno para ver o desempenho</p>
        </div>
      ) : metrics ? (
        <>
        {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-(--card-bg) p-4 rounded-xl border border-(--border-color)">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-sm text-(--text-tertiary)">
                  Média Geral
                </span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold text-(--text-primary)">
                  {metrics.average.toFixed(1)}
                </span>
                <span className={`text-xs px-1.5 py-0.5 rounded ${metrics.average >= 7 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {metrics.average >= 7 ? 'Bom' : 'Atenção'}
                </span>
              </div>
            </div>

            <div className="bg-(--card-bg) p-4 rounded-xl border border-(--border-color)">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="text-sm text-(--text-tertiary)">
                  Tarefas Entregues
                </span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold text-(--text-primary)">
                  {metrics.tasksCompleted}/{metrics.totalTasks}
                </span>
                <span className="text-xs text-(--text-tertiary) mb-1">
                    {Math.round((metrics.tasksCompleted / (metrics.totalTasks || 1)) * 100)}%
                </span>
              </div>
            </div>

             <div className="bg-(--card-bg) p-4 rounded-xl border border-(--border-color)">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <Clock className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <span className="text-sm text-(--text-tertiary)">
                  Presença (Est.)
                </span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold text-(--text-primary)">
                  {metrics.attendance}%
                </span>
              </div>
            </div>
            
             <div className="bg-(--card-bg) p-4 rounded-xl border border-(--border-color)">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
                <span className="text-sm text-(--text-tertiary)">
                  Ocorrências
                </span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold text-(--text-primary)">
                  0
                </span>
                <span className="text-xs text-(--text-tertiary) mb-1">
                  Sem registros
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-(--card-bg) p-6 rounded-xl border border-(--border-color)">
              <h3 className="text-lg font-bold text-(--text-primary) mb-6">
                Evolução das Notas
              </h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={metrics.performanceData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="month" stroke="var(--text-tertiary)" />
                    <YAxis domain={[0, 10]} stroke="var(--text-tertiary)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card-bg)",
                        borderColor: "var(--border-color)",
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="nota"
                      stroke="var(--primary-color)"
                      strokeWidth={2}
                      name="Aluno"
                    />
                    <Line
                      type="monotone"
                      dataKey="media"
                      stroke="#94a3b8"
                      strokeDasharray="5 5"
                      name="Média da Turma"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-(--card-bg) p-6 rounded-xl border border-(--border-color)">
              <h3 className="text-lg font-bold text-(--text-primary) mb-6">
                Desempenho por Matéria
              </h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={metrics.subjectPerformance} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis type="number" domain={[0, 10]} hide />
                    <YAxis
                      dataKey="subject"
                      type="category"
                      width={100}
                      tick={{ fill: "var(--text-secondary)" }}
                    />
                    <Tooltip
                      cursor={{ fill: "var(--bg-secondary)" }}
                      contentStyle={{
                        backgroundColor: "var(--card-bg)",
                        borderColor: "var(--border-color)",
                      }}
                    />
                    <Bar
                      dataKey="score"
                      fill="var(--primary-color)"
                      radius={[0, 4, 4, 0]}
                      barSize={20}
                      name="Média"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      ) : (
          <div className="text-center py-10">Nenhum dado encontrado para este aluno.</div>
      )}
    </div>
  );
}
