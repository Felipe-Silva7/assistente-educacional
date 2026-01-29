import { useState, useEffect, useRef } from "react";
import {
  X,
  Send,
  Bot,
  User,
  Loader2,
  FileText,
  Upload,
  Sparkles,
  TrendingUp,
  Users,
  AlertCircle,
  CheckCircle2,
  BookOpen,
  BarChart3,
} from "lucide-react";
import { GeminiService, extractTextFromPDF } from "./gemini-service";
import RelatorioFiltro from "./RelatorioFiltro";
import type { FiltroRelatorioConfig } from "./RelatorioFiltro";
import type { GeminiContext } from "./gemini-service";

// ===== TIPOS =====
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  metadata?: {
    apiCalls?: string[];
    pdfAnalyzed?: boolean;
    suggestions?: string[];
  };
}

interface DashboardData {
  totalAlunos?: number;
  turmasAtivas?: number;
  atividadesCriadas?: number;
  taxaConclusao?: number;
  alunosRisco?: number;
  atividadesAtrasadas?: Array<{
    nome: string;
    turma: string;
    conclusao: string;
  }>;
  stats?: {
    students: number;
    classes: number;
    activities: number;
    completion_rate: number;
    total_enrollments: number;
    total_submissions: number;
    expected_submissions: number;
  };
  recent_activities?: Array<any>;
  top_classes?: Array<any>;
}

interface SIGAAssistantProps {
  onClose: () => void;
  apiBaseUrl?: string;
  apiToken?: string;
  geminiApiKey: string; // ← OBRIGATÓRIO: Sua chave da API Gemini
}

// ===== COMPONENTE PRINCIPAL =====
export default function SIGAAssistant({
  onClose,
  apiBaseUrl = "https://api.siga.com.br",
  apiToken,
  geminiApiKey,
}: SIGAAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "👋 Olá! Sou o **Assistente SIGA** com IA Gemini!\n\n" +
        "Posso ajudar você a:\n" +
        "• 📊 Analisar desempenho de alunos e turmas\n" +
        "• 📝 Criar planos de aula personalizados\n" +
        "• 🎯 Gerar atividades e exercícios\n" +
        "• 📄 Analisar PDFs (provas, planos, etc.)\n" +
        "• 💡 Dar sugestões pedagógicas baseadas em dados reais\n\n" +
        "**Como posso ajudar hoje?**",
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null,
  );
  const [alunosRiscoData, setAlunosRiscoData] = useState<any[]>([]);
  const [turmasData, setTurmasData] = useState<any[]>([]);
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [selectedClassStudents, setSelectedClassStudents] = useState<any[]>([]);
  const [classStudentsLoading, setClassStudentsLoading] = useState(false);

  // ===== MODAL DE ANÁLISE DO DASHBOARD =====
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);
  const [analysisType, setAnalysisType] = useState<
    "all-classes" | "single-student" | "relatorio"
  >("all-classes");
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [selectedStats, setSelectedStats] = useState<string[]>([
    "desempenho_por_turma",
  ]);
  const [selectedMetric, setSelectedMetric] = useState<string>("desempenho");
  const [timeRange, setTimeRange] = useState<string>("this_month");
  const [scope, setScope] = useState<string>("all_classes");
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [reportLowScores, setReportLowScores] = useState<boolean>(false);
  const [reportLowAttendance, setReportLowAttendance] = useState<boolean>(false);

  // Instância do Gemini Service
  const geminiServiceRef = useRef<GeminiService | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ===== INICIALIZAR GEMINI =====
  useEffect(() => {
    if (geminiApiKey) {
      geminiServiceRef.current = new GeminiService(geminiApiKey);
    }
  }, [geminiApiKey]);

  // ===== AUTO-SCROLL =====
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ===== BUSCAR DADOS DO DASHBOARD =====
  useEffect(() => {
    // Busca apenas uma vez pois o endpoint overview retorna todos os dados
    fetchDashboardData();
  }, [apiToken, apiBaseUrl]);

  // ===== BUSCAR TURMAS E ANALYTICS QUANDO MODAL ABRE =====
  useEffect(() => {
    if (showAnalysisModal) {
      setModalLoading(true);
      Promise.all([
        fetchTurmasData(),
        fetchAnalyticsData()
      ]).finally(() => setModalLoading(false));
    }
  }, [showAnalysisModal]);

  // ===== BUSCAR ALUNOS DE UMA TURMA ESPECÍFICA =====
  useEffect(() => {
    if (selectedClassId && scope === "specific_class") {
      fetchStudentsByClass(selectedClassId);
    } else {
      setSelectedClassStudents([]);
    }
  }, [selectedClassId, scope]);

  const fetchDashboardData = async () => {
    try {
      // Busca dados completos do dashboard do backend
      const response = await fetch(`${apiBaseUrl}/api/v1/dashboard/overview`, {
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setDashboardData(data);

        // Extrai dados de alunos em risco se disponível
        if (data.at_risk_students) {
          setAlunosRiscoData(data.at_risk_students);
        }

        // Extrai dados de turmas se disponível
        if (data.classes) {
          setTurmasData(data.classes);
        }
      }
    } catch (error) {
      console.error("Erro ao buscar dados do dashboard:", error);
    }
  };

  const fetchAlunosRisco = async () => {
    try {
      // Dados já vêm do endpoint overview, aqui é fallback
      const response = await fetch(
        `${apiBaseUrl}/api/v1/students?at_risk=true`,
        {
          headers: {
            Authorization: `Bearer ${apiToken}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (response.ok) {
        const data = await response.json();
        setAlunosRiscoData(data.data || []);
      }
    } catch (error) {
      console.error("Erro ao buscar alunos em risco:", error);
    }
  };

  const fetchTurmas = async () => {
    try {
      // Dados já vêm do endpoint overview, aqui é fallback
      const response = await fetch(`${apiBaseUrl}/api/v1/classes`, {
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setTurmasData(data.data || []);
      }
    } catch (error) {
      console.error("Erro ao buscar turmas:", error);
    }
  };

  const fetchTurmasData = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/v1/classes`, {
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setTurmasData(data.data || data || []);
        return data;
      }
    } catch (error) {
      console.error("Erro ao buscar turmas para modal:", error);
    }
  };

  const fetchAnalyticsData = async () => {
    try {
      // Busca analytics de todas as turmas
      const response = await fetch(`${apiBaseUrl}/api/v1/analytics`, {
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setAnalyticsData(data);
        return data;
      }
    } catch (error) {
      console.error("Erro ao buscar analytics:", error);
    }
  };

  const fetchStudentsByClass = async (classId: string) => {
    try {
      setClassStudentsLoading(true);
      
      // Busca todos os students primeiro
      const studentsResponse = await fetch(
        `${apiBaseUrl}/api/v1/students`,
        {
          headers: {
            Authorization: `Bearer ${apiToken}`,
            "Content-Type": "application/json",
          },
        },
      );

      let studentsMap: any = {};
      if (studentsResponse.ok) {
        const studentsData = await studentsResponse.json();
        (studentsData.data || studentsData || []).forEach((student: any) => {
          studentsMap[student.id] = student;
        });
      }

      // Busca all enrollments (já temos turmasData que vem com school_profile_id)
      const selectedTurma = turmasData.find((t: any) => t.id === classId);
      if (!selectedTurma) return;

      // Busca enrollments do school_profile
      const enrollmentResponse = await fetch(
        `${apiBaseUrl}/api/v1/enrollments?school_profile_id=${selectedTurma.school_profile_id}`,
        {
          headers: {
            Authorization: `Bearer ${apiToken}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (enrollmentResponse.ok) {
        const enrollmentData = await enrollmentResponse.json();
        
        // Filtra apenas alunos desta turma
        const enrollmentsFromClass = (enrollmentData.data || enrollmentData || [])
          .filter((e: any) => e.class_id === classId);

        console.log("📊 Enrollments da turma:", enrollmentsFromClass);

        // Busca activity_grades para notas
        const gradesResponse = await fetch(
          `${apiBaseUrl}/api/v1/activity_grades`,
          {
            headers: {
              Authorization: `Bearer ${apiToken}`,
              "Content-Type": "application/json",
            },
          },
        );

        let gradesData: any = {};
        if (gradesResponse.ok) {
          const gradesInfo = await gradesResponse.json();
          console.log("📝 Todos os activity_grades:", gradesInfo);
          
          (gradesInfo.data || gradesInfo || []).forEach((grade: any) => {
            if (!gradesData[grade.student_id]) {
              gradesData[grade.student_id] = [];
            }
            gradesData[grade.student_id].push(grade);
          });
          console.log("📝 Grades agrupado por student:", gradesData);
        }

        // Mapeia alunos com suas notas
        const studentsFormatted = enrollmentsFromClass.map((enrollment: any) => {
          const studentGrades = gradesData[enrollment.student_id] || [];
          const notaMedia = studentGrades.length > 0
            ? studentGrades.reduce((sum: number, g: any) => sum + (g.score || 0), 0) / studentGrades.length
            : 0;

          // Busca dados do student no map previamente carregado
          const studentInfo = studentsMap[enrollment.student_id] || {};

          console.log(`👤 ${studentInfo.full_name}:`, {
            enrollment_fields: Object.keys(enrollment),
            enrollment,
            grades: studentGrades,
            notaMedia,
          });

          const studentData: any = {
            id: enrollment.student_id || enrollment.id || "",
            nome: studentInfo.full_name || "Sem nome",
            nota: parseFloat(notaMedia.toFixed(2)),
            presenca: enrollment.attendance_percentage || enrollment.attendance || 0,
            total_atividades: studentGrades.length,
          };
          
          // Adiciona status de risco se nota < 6
          if (studentData.nota < 6) {
            studentData.status = "em_risco";
          } else if (studentData.nota < 7) {
            studentData.status = "precisa_melhorar";
          } else {
            studentData.status = "ok";
          }
          
          // Adiciona alerta de frequência se < 75%
          if (studentData.presenca < 75) {
            studentData.alerta_frequencia = true;
          }
          
          return studentData;
        });
        setSelectedClassStudents(studentsFormatted);
      }
    } catch (error) {
      console.error("Erro ao buscar alunos da turma:", error);
      setSelectedClassStudents([]);
    } finally {
      setClassStudentsLoading(false);
    }
  };

  // Busca atividades da turma
  const fetchClassActivities = async (classId: string) => {
    try {
      const response = await fetch(
        `${apiBaseUrl}/api/v1/classes/${classId}/activities`,
        {
          headers: {
            Authorization: `Bearer ${apiToken}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (response.ok) {
        const data = await response.json();
        return data.data || data || [];
      }
    } catch (error) {
      console.error("Erro ao buscar atividades da turma:", error);
      return [];
    }
  };

  // Enriquece dados dos alunos com atividades
  const enrichStudentData = async (classId: string, students: any[]) => {
    try {
      const activities = await fetchClassActivities(classId);
      
      return students.map((student: any) => ({
        ...student,
        total_atividades: activities.length,
        atividades_completadas: activities.filter((a: any) => a.status === "completed").length,
        taxa_conclusao_atividades: activities.length > 0 
          ? Math.round((activities.filter((a: any) => a.status === "completed").length / activities.length) * 100)
          : 0,
      }));
    } catch (error) {
      console.error("Erro ao enriquecer dados:", error);
      return students;
    }
  };

  // Busca dados detalhados de TODAS as turmas com alunos e desempenho
  const fetchAllClassesPerformanceData = async () => {
    try {
      const classesWithPerformance = [];

      // Busca students uma vez
      const studentsResponse = await fetch(
        `${apiBaseUrl}/api/v1/students`,
        {
          headers: {
            Authorization: `Bearer ${apiToken}`,
            "Content-Type": "application/json",
          },
        },
      );

      let studentsMap: any = {};
      if (studentsResponse.ok) {
        const studentsData = await studentsResponse.json();
        (studentsData.data || studentsData || []).forEach((student: any) => {
          studentsMap[student.id] = student;
        });
      }

      for (const turma of turmasData) {
        try {
          // Busca enrollments do school_profile
          const enrollmentResponse = await fetch(
            `${apiBaseUrl}/api/v1/enrollments?school_profile_id=${turma.school_profile_id}`,
            {
              headers: {
                Authorization: `Bearer ${apiToken}`,
                "Content-Type": "application/json",
              },
            },
          );

          if (enrollmentResponse.ok) {
            const enrollmentData = await enrollmentResponse.json();
            
            // Filtra apenas alunos desta turma
            const enrollmentsFromClass = (enrollmentData.data || enrollmentData || [])
              .filter((e: any) => e.class_id === turma.id);

            console.log(`📊 Enrollments da turma ${turma.name}:`, enrollmentsFromClass);

            if (enrollmentsFromClass.length > 0) {
              // Busca activity_grades para pegar notas
              const gradesResponse = await fetch(
                `${apiBaseUrl}/api/v1/activity_grades`,
                {
                  headers: {
                    Authorization: `Bearer ${apiToken}`,
                    "Content-Type": "application/json",
                  },
                },
              );

              let gradesData: any = {};
              if (gradesResponse.ok) {
                const gradesInfo = await gradesResponse.json();
                console.log("📝 Todos os activity_grades:", gradesInfo);
                
                // Mapeia grades por student_id
                (gradesInfo.data || gradesInfo || []).forEach((grade: any) => {
                  if (!gradesData[grade.student_id]) {
                    gradesData[grade.student_id] = [];
                  }
                  gradesData[grade.student_id].push(grade);
                });
                console.log("📝 Grades agrupado:", gradesData);
              }

              // Mapeia alunos com suas notas
              const students = enrollmentsFromClass.map((enrollment: any) => {
                const studentGrades = gradesData[enrollment.student_id] || [];
                const notaMedia = studentGrades.length > 0
                  ? studentGrades.reduce((sum: number, g: any) => sum + (g.score || 0), 0) / studentGrades.length
                  : 0;

                // Busca dados do student no map
                const studentInfo = studentsMap[enrollment.student_id] || {};

                console.log(`👤 ${studentInfo.full_name}:`, {
                  enrollment_keys: Object.keys(enrollment),
                  attendance_percentage: enrollment.attendance_percentage,
                  attendance: enrollment.attendance,
                  grades: studentGrades,
                  notaMedia,
                });

                const studentData: any = {
                  id: enrollment.student_id || enrollment.id || "",
                  nome: studentInfo.full_name || "Sem nome",
                  nota: parseFloat(notaMedia.toFixed(2)),
                  presenca: enrollment.attendance_percentage || enrollment.attendance || 0,
                  total_atividades: studentGrades.length,
                };

                if (studentData.nota < 6) {
                  studentData.status = "em_risco";
                } else if (studentData.nota < 7) {
                  studentData.status = "precisa_melhorar";
                } else {
                  studentData.status = "ok";
                }

                if (studentData.presenca < 75) {
                  studentData.alerta_frequencia = true;
                }

                return studentData;
              });

              if (students.length > 0) {
                // Calcula estatísticas da turma
                const mediaNotas = (students.reduce((acc: number, s: any) => acc + (s.nota || 0), 0) / students.length).toFixed(2);
                const mediaPresenca = (students.reduce((acc: number, s: any) => acc + (s.presenca || 0), 0) / students.length).toFixed(2);

                classesWithPerformance.push({
                  turma: turma.name || turma.nome,
                  id: turma.id,
                  disciplina: turma.subject || "Não especificada",
                  schedule: turma.schedule,
                  total_alunos: students.length,
                  estatisticas: {
                    media_notas: parseFloat(mediaNotas.toString()),
                    media_presenca: parseFloat(mediaPresenca.toString()),
                    alunos_em_risco: students.filter((s: any) => s.status === "em_risco").length,
                    alunos_precisam_melhorar: students.filter((s: any) => s.status === "precisa_melhorar").length,
                    alunos_com_alerta_frequencia: students.filter((s: any) => s.alerta_frequencia).length,
                  },
                  alunos: students,
                });
              }
            }
          }
        } catch (error) {
          console.error(`Erro ao buscar dados da turma ${turma.id}:`, error);
          continue;
        }
      }

      return classesWithPerformance;
    } catch (error) {
      console.error("Erro ao buscar desempenho de todas as turmas:", error);
      return [];
    }
  };

  // ===== CHAMAR API COM CONTEXTO =====
  const callAPI = async (endpoint: string) => {
    try {
      const response = await fetch(`${apiBaseUrl}${endpoint}`, {
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) throw new Error(`Erro na API: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error(`Erro ao chamar ${endpoint}:`, error);
      return null;
    }
  };

  // ===== ANALISAR PDF =====
  const analyzePDF = async (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64 = e.target?.result as string;

        // Simulação de análise (você pode integrar com biblioteca de PDF real)
        setTimeout(() => {
          resolve(
            `📄 **Análise do PDF "${file.name}":**\n\n` +
              `• **Tipo:** Plano de aula/Atividade\n` +
              `• **Páginas detectadas:** 3\n` +
              `• **Tópicos identificados:** Álgebra linear, equações do 2º grau\n` +
              `• **Nível de dificuldade:** Médio\n` +
              `• **Adequado para:** 2º Ano do Ensino Médio\n\n` +
              `💡 **Sugestões:**\n` +
              `- Adicionar mais exercícios práticos\n` +
              `- Incluir exemplos do cotidiano\n` +
              `- Criar questões progressivas (fácil → difícil)`,
          );
        }, 1500);
      };
      reader.readAsDataURL(file);
    });
  };

  // ===== PROCESSAR MENSAGEM DO USUÁRIO COM GEMINI =====
  const processUserMessage = async (userInput: string, file?: File) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: file ? `${userInput}\n\n📎 Arquivo: ${file.name}` : userInput,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      if (!geminiServiceRef.current) {
        throw new Error("Gemini não inicializado. Verifique sua chave de API.");
      }

      let responseContent = "";

      // CASO 1: Análise de PDF
      if (file) {
        try {
          const pdfContent = await extractTextFromPDF(file);
          responseContent = await geminiServiceRef.current.analyzePDF(
            pdfContent,
            file.name,
          );
        } catch (error) {
          responseContent =
            "❌ Erro ao analisar PDF. Verifique se o arquivo é válido.";
        }
      }
      // CASO 2: Detectar intenções específicas
      else {
        const intent = detectIntent(userInput.toLowerCase());

        // Construir contexto para o Gemini
        const context: GeminiContext = {
          dashboardData,
          alunosRisco: alunosRiscoData,
          turmasData: turmasData,
          conversationHistory: messages
            .slice(-6) // Últimas 3 interações
            .map((msg) => ({
              role: msg.role,
              content: msg.content,
            })),
        };

        // CASO ESPECIAL: Criar atividade
        if (intent === "criar-atividade") {
          const topicMatch = userInput.match(
            /de\s+([a-záéíóúãõâêôàèìòùç\s]+)/i,
          );
          const classMatch = userInput.match(/(\d+º\s*ano\s*[AB]?)/i);

          const topic = topicMatch?.[1]?.trim() || "matemática";
          const targetClass = classMatch?.[1] || "Ensino Médio";

          responseContent = await geminiServiceRef.current.generateActivity(
            topic,
            targetClass,
            "médio",
            context,
          );
        }
        // CASO ESPECIAL: Criar plano de aula
        else if (intent === "plano-aula") {
          const topicMatch = userInput.match(
            /de\s+([a-záéíóúãõâêôàèìòùç\s]+)/i,
          );
          const topic = topicMatch?.[1]?.trim() || "revisão geral";

          responseContent = await geminiServiceRef.current.generateLessonPlan(
            topic,
            "Ensino Médio",
            50,
            context,
          );
        }
        // CASO ESPECIAL: Análise de desempenho
        else if (intent === "analise-desempenho") {
          responseContent =
            await geminiServiceRef.current.analyzePerformance(context);
        }
        // CASO GERAL: Perguntas abertas
        else {
          responseContent = await geminiServiceRef.current.generateResponse(
            userInput,
            context,
          );
        }
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responseContent,
        timestamp: new Date(),
        metadata: {
          pdfAnalyzed: !!file,
        },
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Erro ao processar mensagem:", error);

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "❌ Desculpe, ocorreu um erro ao processar sua solicitação. Por favor, tente novamente!\n\n" +
          "Se o erro persistir, verifique:\n" +
          "• Sua chave da API Gemini está correta\n" +
          "• Você tem créditos disponíveis\n" +
          "• Sua conexão com a internet está estável",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
      setUploadedFile(null);
    }
  };

  // ===== DETECTAR INTENÇÃO =====
  const detectIntent = (input: string): string => {
    if (
      input.includes("aluno") &&
      (input.includes("risco") ||
        input.includes("atenção") ||
        input.includes("dificuldade"))
    ) {
      return "alunos-risco";
    }
    if (
      input.includes("turma") &&
      (input.includes("desempenho") || input.includes("como está"))
    ) {
      return "desempenho-turma";
    }
    if (
      input.includes("criar") ||
      input.includes("gerar") ||
      input.includes("atividade") ||
      input.includes("exercício")
    ) {
      return "criar-atividade";
    }
    if (
      input.includes("plano") &&
      (input.includes("aula") || input.includes("ensino"))
    ) {
      return "plano-aula";
    }
    if (
      input.includes("dashboard") ||
      input.includes("panorama") ||
      input.includes("visão geral") ||
      input.includes("análise") ||
      input.includes("desempenho geral")
    ) {
      return "analise-desempenho";
    }
    return "geral";
  };

  // ===== ENVIAR MENSAGEM =====
  const handleSend = () => {
    if (!input.trim() && !uploadedFile) return;
    processUserMessage(input, uploadedFile || undefined);
    setInput("");
  };

  // ===== ANÁLISE COMPLETA DO DASHBOARD =====
  const handleAnalysisSend = async (message: string) => {
    await processUserMessage(message, undefined);
    setInput("");
  };

  // ===== UPLOAD DE ARQUIVO =====
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setUploadedFile(file);
    }
  };

  // ===== SUGESTÕES RÁPIDAS =====
  const quickActions = [
    {
      icon: Users,
      label: "Alunos em Risco",
      prompt: "Quais alunos estão precisando de atenção especial?",
    },
    {
      icon: BarChart3,
      label: "Dashboard Completo",
      prompt: "Me mostre uma análise completa do meu dashboard",
    },
    {
      icon: Sparkles,
      label: "Criar Atividade",
      prompt: "Crie uma atividade de álgebra para o 2º Ano B",
    },
    {
      icon: BookOpen,
      label: "Plano de Aula",
      prompt: "Preciso de um plano de aula de revisão",
    },
  ];

  // ===== RENDER =====
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden border border-gray-200 dark:border-gray-700">
        {/* HEADER */}
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center shadow-lg">
              <Bot className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Assistente SIGA
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Tutor Inteligente • Sempre Online
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
            title="Fechar assistente"
            aria-label="Fechar assistente"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50 dark:bg-gray-900">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${
                msg.role === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === "user"
                    ? "bg-blue-500"
                    : "bg-gradient-to-br from-purple-500 to-indigo-600"
                }`}
              >
                {msg.role === "user" ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <Bot className="w-5 h-5 text-white" />
                )}
              </div>
              <div
                className={`flex-1 ${msg.role === "user" ? "text-right" : ""}`}
              >
                <div
                  className={`inline-block max-w-[80%] rounded-2xl px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-blue-500 text-white rounded-tr-none"
                      : "bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-tl-none shadow-md border border-gray-200 dark:border-gray-700"
                  }`}
                >
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">
                    {msg.content.split("\n").map((line, i) => (
                      <p key={i} className={i > 0 ? "mt-2" : ""}>
                        {line}
                      </p>
                    ))}
                  </div>
                  {msg.metadata?.apiCalls && (
                    <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700 text-xs opacity-70">
                      🔗 APIs consultadas: {msg.metadata.apiCalls.join(", ")}
                    </div>
                  )}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 px-2">
                  {msg.timestamp.toLocaleTimeString("pt-BR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl rounded-tl-none px-4 py-3 shadow-md border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Analisando dados...
                  </span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* QUICK ACTIONS */}
        <div className="px-6 py-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <div className="grid grid-cols-4 gap-2">
            {quickActions.map((action, i) => (
              <button
                key={i}
                onClick={() => {
                  if (action.label === "Dashboard Completo") {
                    setShowAnalysisModal(true);
                  } else {
                    setInput(action.prompt);
                    setTimeout(() => handleSend(), 100);
                  }
                }}
                className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
              >
                <action.icon className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-500" />
                <span className="text-xs text-gray-600 dark:text-gray-400 group-hover:text-blue-500">
                  {action.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* INPUT */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          {uploadedFile && (
            <div className="mb-2 px-3 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-500" />
                <span className="text-sm text-blue-700 dark:text-blue-300">
                  {uploadedFile.name}
                </span>
              </div>
              <button
                onClick={() => setUploadedFile(null)}
                className="text-blue-500 hover:text-blue-700"
                title="Remover arquivo"
                aria-label="Remover arquivo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="flex gap-2">
            <input
              type="file"
              ref={fileInputRef}
              accept=".pdf"
              onChange={handleFileUpload}
              className="hidden"
              aria-label="Enviar arquivo PDF"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
              title="Enviar PDF"
            >
              <Upload className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Digite sua pergunta... (Ex: Quais alunos estão com dificuldade?)"
              className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />

            <button
              onClick={handleSend}
              disabled={!input.trim() && !uploadedFile}
              className="px-6 py-3 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg"
            >
              <Send className="w-5 h-5" />
              Enviar
            </button>
          </div>
        </div>
      </div>

      {/* MODAL DE ANÁLISE DO DASHBOARD */}
      {showAnalysisModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-[60]">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-yellow-500" />
                Análise do Dashboard
              </h3>
              <button
                onClick={() => setShowAnalysisModal(false)}
                title="Fechar análise do dashboard"
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* LOADING STATE */}
            {modalLoading && (
              <div className="flex flex-col items-center justify-center py-12 gap-4">
                <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                <p className="text-gray-600 dark:text-gray-400">Carregando dados das turmas e analytics...</p>
              </div>
            )}

            {/* CONTEÚDO DO MODAL */}
            {!modalLoading && (
            <div className="space-y-4 mb-6">
              {/* INFO: DADOS CARREGADOS */}
              {analyticsData && (
                <div className="p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-blue-900 dark:text-blue-200">
                    ✓ Dados carregados: <strong>{turmasData.length} turma(s)</strong> | 
                    <strong> {analyticsData.data?.length || Object.keys(analyticsData || {}).length} analytics disponível(is)</strong>
                  </p>
                </div>
              )}

              {/* ===== FILTROS: MÉTRICA / PERÍODO / ESCOPO / RELATÓRIO ===== */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                    Métrica
                  </div>
                  <select
                    title="Selecionar métrica de análise"
                    value={selectedMetric}
                    onChange={(e) => setSelectedMetric(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="desempenho">Desempenho (notas)</option>
                    <option value="engajamento">Engajamento / participação</option>
                    <option value="media">Média geral por turma</option>
                  </select>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                    Período
                  </div>
                  <select
                    title="Selecionar período de análise"
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="this_month">Este mês</option>
                    <option value="last_30">Últimos 30 dias</option>
                    <option value="all_time">Todo o período</option>
                  </select>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                    Escopo
                  </div>
                  <select
                    title="Selecionar escopo de análise"
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="all_classes">Todas as turmas</option>
                    <option value="specific_class">Turma específica</option>
                    <option value="single_student">Aluno específico</option>
                  </select>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                    Turma (quando aplicável)
                  </div>
                  <select
                    title="Selecionar turma para análise"
                    disabled={scope !== "specific_class"}
                    value={selectedClassId ?? ""}
                    onChange={(e) => setSelectedClassId(e.target.value || null)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white disabled:opacity-50"
                  >
                    <option value="">Selecionar turma...</option>
                    {turmasData.map((t: any) => (
                      <option key={t.id} value={t.id}>
                        {t.name || t.nome}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-span-2 flex gap-4 items-center">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={reportLowScores}
                      onChange={(e) => setReportLowScores(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Gerar relatório de alunos com notas baixas</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={reportLowAttendance}
                      onChange={(e) => setReportLowAttendance(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Gerar relatório de faltas / presença baixa</span>
                  </label>
                </div>
              </div>
            </div>
            )}

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowAnalysisModal(false)}
                className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={async () => {
                  let analysisPrompt = "";

                  // Se é análise de turma específica, inclui dados enriquecidos dos alunos
                  if (scope === "specific_class" && selectedClassId && selectedClassStudents.length > 0) {
                    const selectedTurma = turmasData.find((t: any) => t.id === selectedClassId);
                    const turmaName = selectedTurma?.name || selectedTurma?.nome || selectedClassId;
                    
                    // Enriquece dados com informações de atividades
                    const enrichedStudents = await enrichStudentData(selectedClassId, selectedClassStudents);
                    
                    // Calcula estatísticas da turma
                    const mediaNotas = enrichedStudents.length > 0 
                      ? (enrichedStudents.reduce((acc: number, s: any) => acc + (s.nota || 0), 0) / enrichedStudents.length).toFixed(2)
                      : 0;
                    
                    const mediaPresenca = enrichedStudents.length > 0 
                      ? (enrichedStudents.reduce((acc: number, s: any) => acc + (s.presenca || 0), 0) / enrichedStudents.length).toFixed(2)
                      : 0;
                    
                    const alunosEmRisco = enrichedStudents.filter((s: any) => s.status === "em_risco").length;
                    const alunosPrecisam = enrichedStudents.filter((s: any) => s.status === "precisa_melhorar").length;
                    const comAlertaFrequencia = enrichedStudents.filter((s: any) => s.alerta_frequencia).length;

                    // Filtra alunos conforme relatórios solicitados
                    let alunosParaRelatorio = enrichedStudents;
                    const relatorios_aplicados = [] as string[];

                    if (reportLowScores || reportLowAttendance) {
                      if (reportLowScores) {
                        alunosParaRelatorio = alunosParaRelatorio.filter((s: any) => s.nota < 7);
                        relatorios_aplicados.push("Alunos com notas baixas (nota < 7)");
                      }
                      if (reportLowAttendance) {
                        alunosParaRelatorio = alunosParaRelatorio.filter((s: any) => s.presenca < 75);
                        relatorios_aplicados.push("Alunos com frequência baixa (< 75%)");
                      }
                    }
                    
                    const classDataFormatted = {
                      turma: turmaName,
                      disciplina: selectedTurma?.subject || "Não especificada",
                      total_alunos: enrichedStudents.length,
                      periodo: timeRange === "this_month" ? "Este mês" : timeRange === "last_30" ? "Últimos 30 dias" : "Todo o período",
                      metrica_analise: selectedMetric === "desempenho" ? "Desempenho (notas)" : selectedMetric === "engajamento" ? "Engajamento" : "Média geral",
                      relatorios_solicitados: relatorios_aplicados.length > 0 ? relatorios_aplicados : ["Análise geral da turma"],
                      estatisticas: {
                        media_notas: parseFloat(mediaNotas.toString()),
                        media_presenca: parseFloat(mediaPresenca.toString()),
                        alunos_em_risco: alunosEmRisco,
                        alunos_precisam_melhorar: alunosPrecisam,
                        alunos_com_alerta_frequencia: comAlertaFrequencia,
                      },
                      alunos: alunosParaRelatorio,
                    };

                    analysisPrompt = `Forneça análise pedagógica detalhada e recomendações específicas baseado nos seguintes dados de desempenho:\n\n${JSON.stringify(classDataFormatted, null, 2)}`;
                  } else if (scope === "all_classes") {
                    // Busca dados detalhados de TODAS as turmas com alunos e desempenho
                    setLoading(true);
                    const allClassesPerformance = await fetchAllClassesPerformanceData();
                    
                    const allClassesData = {
                      periodo: timeRange === "this_month" ? "Este mês" : timeRange === "last_30" ? "Últimos 30 dias" : "Todo o período",
                      metrica_analise: selectedMetric === "desempenho" ? "Desempenho (notas)" : selectedMetric === "engajamento" ? "Engajamento" : "Média geral",
                      total_turmas: allClassesPerformance.length,
                      dashboard_stats: dashboardData?.stats || {},
                      turmas: allClassesPerformance,
                    };

                    analysisPrompt = `Forneça análise pedagógica completa e recomendações estratégicas por turma baseado nos seguintes dados detalhados de desempenho:\n\n${JSON.stringify(allClassesData, null, 2)}`;
                  } else {
                    // Monta prompt com dados de dashboard + analytics + turmas (para análises gerais)
                    const dashboardDataStr = dashboardData ? JSON.stringify(dashboardData, null, 2) : "Dados não disponíveis";
                    const analyticsDataStr = analyticsData ? JSON.stringify(analyticsData, null, 2) : "Analytics não disponível";
                    const turmasDataStr = turmasData.length > 0 ? JSON.stringify(turmasData, null, 2) : "Turmas não carregadas";

                    if (analysisType === "relatorio") {
                      analysisPrompt = `📄 **Análise de Relatório**\n\nDados do Dashboard Geral:\n${dashboardDataStr}\n\nDados de Analytics:\n${analyticsDataStr}\n\nDados das Turmas:\n${turmasDataStr}`;
                    }
                  }

                  if (analysisPrompt) {
                    setShowAnalysisModal(false);
                    setMessages((prev) => [
                      ...prev,
                      {
                        id: Date.now().toString(),
                        role: "user",
                        content: analysisPrompt,
                        timestamp: new Date(),
                      },
                    ]);
                    setLoading(true);

                    const statsList = selectedStats.length
                      ? `Estatísticas solicitadas: ${selectedStats.join(", ")}`
                      : "Nenhuma estatística específica selecionada";

                    const metricLabel = selectedMetric === "desempenho" ? "Desempenho (notas)" : selectedMetric === "engajamento" ? "Engajamento" : "Média geral";
                    const periodLabel = timeRange === "this_month" ? "Este mês" : timeRange === "last_30" ? "Últimos 30 dias" : "Todo o período";
                    const scopeLabel = scope === "all_classes" ? "Todas as turmas" : scope === "specific_class" ? `Turma: ${selectedClassId || "(não selecionada)"}` : "Aluno específico";

                    const reportsRequested = [] as string[];
                    if (reportLowScores) reportsRequested.push("alunos com notas baixas");
                    if (reportLowAttendance) reportsRequested.push("alunos com presença/faltas críticas");

                    const reportsLabel = reportsRequested.length
                      ? `Relatórios solicitados: ${reportsRequested.join(", ")}`
                      : "";

                    // Adiciona filtros apenas se NÃO for análise de turma específica
                    let finalPrompt = analysisPrompt;
                    if (scope !== "specific_class") {
                      const meta = `\n\n📋 **Filtros Aplicados:**\nMétrica: ${metricLabel}\nPeríodo: ${periodLabel}\nEscopo: ${scopeLabel}\n${statsList}\n${reportsLabel}`;
                      finalPrompt = `${analysisPrompt}${meta}`;
                    }

                    await handleAnalysisSend(finalPrompt);
                  }
                }}
                className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Analisar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
