import { useState, useEffect } from "react";
import { Plus, Trash2, User, X, Search } from "lucide-react";
import { useAuth } from "../../../app/AuthContext";
import { useSchoolProfile } from "../../../app/SchoolProfileContext";
import {
  getStudents,
  createStudent,
  deleteStudent,
  enrollStudent,
  getEnrollments,
} from "../../../lib/api";
import type {
  EnrollmentData,
  StudentData as ApiStudentData,
} from "../../../lib/api";

export interface Student extends ApiStudentData {
  name: string; // Map full_name to name
}

interface StudentsManagerProps {
  className: string;
  classId: string;
  onClose: () => void;
}

export default function StudentsManager({
  className,
  classId,
  onClose,
}: StudentsManagerProps) {
  const { token } = useAuth();
  const { activeProfile } = useSchoolProfile();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    if (!token) return;
    try {
      setLoading(true);
      // 1. Fetch all students
      const allStudents = await getStudents(token, activeProfile?.id);
      // 2. Fetch enrollments
      const enrollments = await getEnrollments(token, activeProfile?.id);

      // 3. Filter students that are enrolled in this class
      const classEnrollments = enrollments.filter(
        (e) => e.class_id === classId,
      );
      const enrolledStudentIds = new Set(
        classEnrollments.map((e) => e.student_id),
      );

      const classStudents = allStudents.filter((s) =>
        enrolledStudentIds.has(s.id),
      );

      const mappedStudents = classStudents.map((s) => ({
        ...s,
        name: s.full_name,
      }));
      setStudents(mappedStudents);
    } catch (err) {
      console.error("Failed to fetch students", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [token, classId, activeProfile?.id]); // Add classId and activeProfile?.id dependency

  const [searchTerm, setSearchTerm] = useState("");
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentEmail, setNewStudentEmail] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleAddStudent = async () => {
    if (!newStudentName.trim() || !token) return;

    try {
      const trimmedEmail = newStudentEmail.trim();
      const payload = {
        full_name: newStudentName,
        email: trimmedEmail || undefined,
        registration_code: Date.now().toString(), // Auto-generate or ask input
        school_profile_id: activeProfile?.id,
      };

      const created = await createStudent(payload, token);

      // Automatically enroll student in the current class
      await enrollStudent(classId, created.id, token, activeProfile?.id);

      const newStudent: Student = { ...created, name: created.full_name };

      setStudents([...students, newStudent]);
      setNewStudentName("");
      setNewStudentEmail("");
      setIsAdding(false);
    } catch (err) {
      console.error("Failed to create student", err);
      alert("Erro ao adicionar aluno.");
    }
  };

  const handleRemoveStudent = (id: string) => {
    if (window.confirm("Deseja remover este aluno da turma?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="flex flex-col h-full bg-(--card-bg)">
      <div className="p-6 border-b border-(--border-color)">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-xl font-bold text-(--text-primary)">
              Gerenciar Alunos
            </h2>
            <p className="text-sm text-(--text-tertiary)">{className}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-(--bg-accent) rounded-full transition text-(--text-tertiary)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-(--text-tertiary)" />
            <input
              type="text"
              placeholder="Buscar aluno..."
              className="w-full pl-9 pr-4 py-2 border border-(--border-color) rounded-lg bg-(--input-bg) text-(--text-primary) outline-none focus:ring-2 focus:ring-(--primary-color)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => setIsAdding(true)}
            className="px-4 py-2 bg-(--primary-color) text-white rounded-lg font-medium hover:opacity-90 transition flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Adicionar
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {loading ? (
          <div className="text-center py-10 text-(--text-tertiary)">
            Carregando alunos...
          </div>
        ) : (
          <>
            {isAdding && (
              <div className="p-4 border border-(--primary-color) rounded-lg bg-(--bg-secondary) animate-in fade-in slide-in-from-top-2">
                <h3 className="text-sm font-bold mb-3 text-(--text-primary)">
                  Novo Aluno
                </h3>
                <div className="space-y-3">
                  <input
                    autoFocus
                    type="text"
                    placeholder="Nome completo"
                    className="w-full px-3 py-2 border border-(--border-color) rounded-lg bg-(--input-bg) text-(--text-primary)"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                  />
                  <input
                    type="email"
                    placeholder="E-mail (opcional)"
                    className="w-full px-3 py-2 border border-(--border-color) rounded-lg bg-(--input-bg) text-(--text-primary)"
                    value={newStudentEmail}
                    onChange={(e) => setNewStudentEmail(e.target.value)}
                  />
                  <div className="flex gap-2 justify-end pt-2">
                    <button
                      onClick={() => setIsAdding(false)}
                      className="px-3 py-1 text-sm text-(--text-tertiary) hover:text-(--text-primary)"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={handleAddStudent}
                      disabled={!newStudentName.trim()}
                      className="px-4 py-1.5 bg-(--primary-color) text-white rounded-md text-sm font-medium disabled:opacity-50"
                    >
                      Confirmar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-3 border border-(--border-color) rounded-lg hover:bg-(--bg-accent) transition group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-(--bg-secondary) flex items-center justify-center text-(--text-secondary)">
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
                  <button
                    onClick={() => handleRemoveStudent(student.id)}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full opacity-0 group-hover:opacity-100 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-(--text-tertiary)">
                {searchTerm
                  ? "Nenhum aluno encontrado."
                  : "Nenhum aluno cadastrado."}
              </div>
            )}
          </>
        )}
      </div>

      <div className="p-4 bg-(--bg-secondary) border-t border-(--border-color) text-center">
        <p className="text-xs text-(--text-tertiary)">
          Total: {students.length} alunos
        </p>
      </div>
    </div>
  );
}
