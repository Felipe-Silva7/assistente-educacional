import { useState, useEffect, useRef } from "react";
import {
  X,
  FileText,
  Calendar,
  AlertCircle,
  GraduationCap,
  Trophy,
  ClipboardList,
  Target,
  FlaskConical,
  Sparkles,
  Loader2,
  Download,
  ArrowLeft,
  School,
  User,
} from "lucide-react";
import { useAuth } from "../../../app/AuthContext";
import { useSchoolProfile } from "../../../app/SchoolProfileContext";
import { getClasses } from "../../../lib/api/classes";
import type { ClassData } from "../../../lib/api/types";

// CSS de print simplificado
const printStyles = `
  @media print {
    body * {
      visibility: hidden;
    }
    
    .print-section, .print-section * {
      visibility: visible !important;
    }
    
    .print-section {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      background: white;
    }
    
    @page {
      size: A4;
      margin: 20mm;
    }
  }
`;

interface UserData {
  id: string;
  email: string;
  is_active: boolean;
  full_name?: string;
  institution?: string;
  city?: string;
  created_at?: string;
}

export default function EvaluationCreatorWithPDF({
  onClose,
}: {
  onClose: () => void;
}) {
  const { token, user } = useAuth();
  const { activeProfile } = useSchoolProfile();

  // Injetar estilos de print
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = printStyles;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const [step, setStep] = useState<"form" | "preview">("form");
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [classes, setClasses] = useState<ClassData[]>([]);
  const [loadingClasses, setLoadingClasses] = useState(true);

  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    class: "",
    type: "monthly_exam",
    weight: "10.0",
    dueDate: "",
    professorName: "",
    schoolName: "",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<any>(null);
  const [error, setError] = useState("");

  // Buscar dados completos do usuário
  useEffect(() => {
    const fetchUserData = async () => {
      if (!token) {
        setLoadingUser(false);
        return;
      }

      try {
        const response = await fetch("/api/v1/users/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setUserData(data);
        }
      } catch (err) {
        console.error("Erro ao buscar dados do usuário:", err);
      } finally {
        setLoadingUser(false);
      }
    };

    fetchUserData();
  }, [token]);

  // Atualizar formulário com dados do contexto
  useEffect(() => {
    const professorName = user?.full_name || userData?.full_name || "";
    const schoolName = activeProfile?.name || activeProfile?.institution || "";

    setFormData((prev) => ({
      ...prev,
      professorName,
      schoolName,
    }));
  }, [user, userData, activeProfile]);

  // Carregar turmas da escola ativa
  useEffect(() => {
    const fetchClasses = async () => {
      if (!token || !activeProfile?.id) {
        setLoadingClasses(false);
        return;
      }

      try {
        const schoolProfileId = activeProfile.id;
        const classesData = await getClasses(token, schoolProfileId);
        setClasses(classesData);
      } catch (err) {
        console.error("Erro ao buscar turmas:", err);
        setClasses([]);
      } finally {
        setLoadingClasses(false);
      }
    };

    fetchClasses();
  }, [token, activeProfile]);

  // Atualizar disciplina automaticamente quando turma for selecionada
  useEffect(() => {
    if (formData.class && classes.length > 0) {
      const selectedClass = classes.find((c) => c.id === formData.class);
      if (selectedClass && selectedClass.subject) {
        setFormData((prev) => ({
          ...prev,
          subject: selectedClass.subject || "",
        }));
      }
    }
  }, [formData.class, classes]);

  const types = [
    { id: "monthly_exam", label: "Prova Mensal", icon: FileText },
    { id: "bimonthly_exam", label: "Prova Bimestral", icon: AlertCircle },
    { id: "mock_exam", label: "Simulado", icon: ClipboardList },
    { id: "final_project", label: "Trabalho Final", icon: Trophy },
    {
      id: "practical_activity",
      label: "Atividade Prática",
      icon: FlaskConical,
    },
    { id: "quiz", label: "Quiz/Teste", icon: Target },
  ];

  const handleGenerateWithAI = async () => {
    if (!formData.subject || !formData.class || !formData.title) {
      setError("Preencha disciplina, turma e título antes de gerar com IA");
      return;
    }

    setIsGenerating(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5678/webhook-test/11d239d1-88ab-47d7-af7c-316f4e863405",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            disciplina: formData.subject,
            serie: formData.class,
            tema: formData.title,
            tipo_avaliacao: types.find((t) => t.id === formData.type)?.label,
            peso: formData.weight,
            objetivo: `Criar uma ${types.find((t) => t.id === formData.type)?.label} sobre ${formData.title} para alunos do ${formData.class}`,
            origem: "evaluation_creator",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Erro ao gerar conteúdo com IA");
      }

      const data = await response.json();

      if (data.success && data.plano_aula) {
        setGeneratedContent(data.plano_aula);
        setStep("preview");
      } else {
        throw new Error("Resposta inválida da IA");
      }
    } catch (err: any) {
      setError(err.message || "Erro ao conectar com o servidor");
      console.error("Erro na geração:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadPDF = () => {
    // Criar uma nova janela para impressão
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Por favor, permita pop-ups para gerar o PDF');
      return;
    }

    // Obter o HTML da prova
    const provaHTML = renderProvaHTML();

    // Escrever o conteúdo completo da página
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${formData.title || 'Prova'}</title>
          <meta charset="UTF-8">
          <style>
            @page {
              size: A4;
              margin: 20mm;
            }
            
            body {
              font-family: 'Times New Roman', Times, serif;
              font-size: 12pt;
              line-height: 1.5;
              color: #000;
              margin: 0;
              padding: 0;
              background: white;
            }
            
            .prova-container {
              width: 100%;
              max-width: 170mm;
              margin: 0 auto;
              padding: 0;
            }
            
            /* Estilos específicos da prova */
            .cabecalho {
              text-align: center;
              margin-bottom: 25px;
              border-bottom: 2px solid #000;
              padding-bottom: 15px;
              page-break-inside: avoid;
            }
            
            .escola-nome {
              font-size: 16pt;
              font-weight: bold;
              text-transform: uppercase;
              margin-bottom: 5px;
            }
            
            .detalhes-prova {
              display: flex;
              justify-content: space-between;
              margin: 15px 0;
              font-size: 11pt;
              flex-wrap: wrap;
            }
            
            .detalhes-item {
              margin: 5px 0;
              min-width: 150px;
            }
            
            .detalhes-aluno {
              margin: 20px 0;
              padding: 10px;
              border: 1px solid #ccc;
              page-break-inside: avoid;
            }
            
            .titulo-prova {
              text-align: center;
              font-size: 14pt;
              font-weight: bold;
              margin: 30px 0;
              page-break-inside: avoid;
            }
            
            .instrucoes {
              background: #f8f9fa;
              border-left: 4px solid #2c5282;
              padding: 12px;
              margin: 20px 0;
              font-size: 11pt;
              page-break-inside: avoid;
            }
            
            .secao {
              margin: 30px 0;
              page-break-inside: avoid;
            }
            
            .secao-titulo {
              font-size: 13pt;
              font-weight: bold;
              border-bottom: 1px solid #000;
              padding-bottom: 5px;
              margin-bottom: 20px;
              page-break-inside: avoid;
            }
            
            .questao {
              margin-bottom: 25px;
              page-break-inside: avoid;
            }
            
            .questao-numero {
              font-weight: bold;
              display: inline-block;
              margin-right: 8px;
              min-width: 25px;
            }
            
            .alternativas {
              margin-left: 25px;
              margin-top: 10px;
            }
            
            .alternativa {
              margin-bottom: 8px;
              display: flex;
              align-items: flex-start;
            }
            
            .alternativa-letra {
              margin-right: 10px;
              min-width: 20px;
              font-weight: bold;
            }
            
            .espaco-resposta {
              border: 1px solid #ccc;
              min-height: 150px;
              margin: 15px 0;
              padding: 10px;
              background: repeating-linear-gradient(
                to bottom,
                transparent,
                transparent 24px,
                #f0f0f0 24px,
                #f0f0f0 25px
              );
              page-break-inside: avoid;
            }
            
            .valor-questao {
              float: right;
              font-weight: bold;
              color: #2c5282;
            }
            
            .rodape {
              margin-top: 50px;
              text-align: center;
              font-size: 10pt;
              color: #666;
              border-top: 1px solid #ccc;
              padding-top: 10px;
              page-break-inside: avoid;
            }
            
            /* Evitar quebra ruim */
            .questao:last-child {
              page-break-after: avoid;
            }
            
            .secao:last-child {
              page-break-after: avoid;
            }
          </style>
        </head>
        <body>
          <div class="prova-container">
            ${provaHTML}
          </div>
          <script>
            // Imprimir automaticamente quando a página carregar
            window.onload = function() {
              setTimeout(function() {
                window.print();
                // Fechar a janela após impressão (alguns navegadores bloqueiam)
                setTimeout(function() {
                  window.close();
                }, 1000);
              }, 500);
            };
            
            // Fallback para navegadores que bloqueiam window.close()
            window.onafterprint = function() {
              setTimeout(function() {
                window.close();
              }, 100);
            };
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "___/___/______";
    const date = new Date(dateString + "T00:00:00");
    return date.toLocaleDateString("pt-BR");
  };

  const getClassName = () => {
    if (!formData.class || !classes.length) return "";
    const selectedClass = classes.find(c => c.id === formData.class);
    return selectedClass?.name || formData.class;
  };

  // Função para renderizar o HTML da prova
  const renderProvaHTML = () => {
    if (!generatedContent) return "";

    return `
      <div class="cabecalho">
        <div class="escola-nome">
          ${formData.schoolName || "ESCOLA ESTADUAL"}
        </div>
        <div style="font-size: 11pt; margin-bottom: 10px;">
          ${formData.professorName ? `Professor(a): ${formData.professorName}` : ""}
        </div>
        
        <div class="detalhes-prova">
          <div class="detalhes-item">
            <strong>Disciplina:</strong> ${formData.subject}
          </div>
          <div class="detalhes-item">
            <strong>Turma:</strong> ${getClassName()}
          </div>
          <div class="detalhes-item">
            <strong>Data:</strong> ${formatDate(formData.dueDate)}
          </div>
        </div>
        
        <div class="detalhes-aluno">
          <div style="margin-bottom: 8px;">
            <strong>Aluno(a):</strong> _________________________________________________
          </div>
          <div>
            <strong>Nº:</strong> ______ &nbsp;&nbsp;&nbsp;&nbsp;
            <strong>Nota:</strong> ______ / ${formData.weight}
          </div>
        </div>
      </div>

      <div class="titulo-prova">
        ${formData.title}
      </div>
      <div style="text-align: center; font-size: 11pt; margin-bottom: 25px;">
        ${types.find(t => t.id === formData.type)?.label} • Valor: ${formData.weight} pontos
      </div>

      ${generatedContent.orientacoes_professor && generatedContent.orientacoes_professor.length > 0 ? `
        <div class="instrucoes">
          <strong style="display: block; margin-bottom: 5px;">INSTRUÇÕES:</strong>
          <ul style="margin-left: 20px; font-size: 10.5pt;">
            ${generatedContent.orientacoes_professor.slice(0, 4).map((inst: string, idx: number) => 
              `<li style="margin-bottom: 3px;">${inst}</li>`
            ).join('')}
          </ul>
        </div>
      ` : ''}

      ${generatedContent.estrutura_avaliacao?.questoes_objetivas?.exemplos ? `
        <div class="secao">
          <div class="secao-titulo">
            PARTE I - QUESTÕES OBJETIVAS 
            <span style="float: right; font-size: 11pt;">
              (Valor: ${generatedContent.estrutura_avaliacao.questoes_objetivas.valor_cada} pts cada)
            </span>
          </div>
          
          ${generatedContent.estrutura_avaliacao.questoes_objetivas.exemplos.map((questao: any, idx: number) => `
            <div class="questao">
              <div class="questao-enunciado">
                <span class="questao-numero">${questao.numero}.</span>
                ${questao.enunciado}
                <span class="valor-questao">(${generatedContent.estrutura_avaliacao.questoes_objetivas.valor_cada} pts)</span>
              </div>
              
              <div class="alternativas">
                ${questao.alternativas?.map((alternativa: string, altIdx: number) => {
                  const letras = ['A', 'B', 'C', 'D', 'E'];
                  return `
                    <div class="alternativa">
                      <span class="alternativa-letra">( ${letras[altIdx]} )</span>
                      <span>${alternativa}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${generatedContent.estrutura_avaliacao?.questoes_dissertativas?.exemplos ? `
        <div class="secao">
          <div class="secao-titulo">
            PARTE II - QUESTÕES DISSERTATIVAS
          </div>
          
          ${generatedContent.estrutura_avaliacao.questoes_dissertativas.exemplos.map((questao: any, idx: number) => `
            <div class="questao">
              <div class="questao-enunciado">
                <span class="questao-numero">${questao.numero}.</span>
                ${questao.enunciado}
                <span class="valor-questao">(${questao.valor} pts)</span>
              </div>
              
              <div class="espaco-resposta">
                <!-- Linhas para resposta -->
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div class="rodape">
        ${generatedContent.habilidades_bncc && generatedContent.habilidades_bncc.length > 0 ? `
          <div style="font-size: 9pt; margin-top: 10px;">
            <strong>Avaliação alinhada à BNCC:</strong><br>
            ${generatedContent.habilidades_bncc.map((h: any, idx: number) => 
              `${h.codigo}${idx < generatedContent.habilidades_bncc.length - 1 ? ', ' : ''}`
            ).join('')}
          </div>
        ` : ''}
        <div style="margin-top: 15px; font-size: 9pt;">
          <strong>Boa Prova!</strong>
        </div>
      </div>
    `;
  };

  // Renderização da pré-visualização
  const renderPreview = () => {
    if (!generatedContent) return null;

    return (
      <div className="print-section bg-white p-8">
        {/* Mesmo conteúdo que será impresso, mas em uma div separada */}
        <div className="prova-container" style={{
          fontFamily: "'Times New Roman', Times, serif",
          fontSize: '12pt',
          lineHeight: '1.5',
          color: '#000',
          maxWidth: '170mm',
          margin: '0 auto'
        }}>
          {/* Cabeçalho */}
          <div className="cabecalho">
            <div className="escola-nome">
              {formData.schoolName || "ESCOLA ESTADUAL"}
            </div>
            <div style={{ fontSize: '11pt', marginBottom: '10px' }}>
              {formData.professorName ? `Professor(a): ${formData.professorName}` : ""}
            </div>
            
            <div className="detalhes-prova">
              <div className="detalhes-item">
                <strong>Disciplina:</strong> {formData.subject}
              </div>
              <div className="detalhes-item">
                <strong>Turma:</strong> {getClassName()}
              </div>
              <div className="detalhes-item">
                <strong>Data:</strong> {formatDate(formData.dueDate)}
              </div>
            </div>
            
            <div className="detalhes-aluno">
              <div style={{ marginBottom: '8px' }}>
                <strong>Aluno(a):</strong> _________________________________________________
              </div>
              <div>
                <strong>Nº:</strong> ______ &nbsp;&nbsp;&nbsp;&nbsp;
                <strong>Nota:</strong> ______ / {formData.weight}
              </div>
            </div>
          </div>

          {/* Título */}
          <div className="titulo-prova">
            {formData.title}
          </div>
          <div style={{ textAlign: 'center', fontSize: '11pt', marginBottom: '25px' }}>
            {types.find(t => t.id === formData.type)?.label} • Valor: {formData.weight} pontos
          </div>

          {/* Instruções */}
          {generatedContent.orientacoes_professor && generatedContent.orientacoes_professor.length > 0 && (
            <div className="instrucoes">
              <strong style={{ display: 'block', marginBottom: '5px' }}>INSTRUÇÕES:</strong>
              <ul style={{ marginLeft: '20px', fontSize: '10.5pt' }}>
                {generatedContent.orientacoes_professor.slice(0, 4).map((inst: string, idx: number) => (
                  <li key={idx} style={{ marginBottom: '3px' }}>{inst}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Questões Objetivas */}
          {generatedContent.estrutura_avaliacao?.questoes_objetivas?.exemplos && (
            <div className="secao">
              <div className="secao-titulo">
                PARTE I - QUESTÕES OBJETIVAS 
                <span style={{ float: 'right', fontSize: '11pt' }}>
                  (Valor: {generatedContent.estrutura_avaliacao.questoes_objetivas.valor_cada} pts cada)
                </span>
              </div>
              
              {generatedContent.estrutura_avaliacao.questoes_objetivas.exemplos.map((questao: any, idx: number) => (
                <div key={idx} className="questao">
                  <div className="questao-enunciado">
                    <span className="questao-numero">{questao.numero}.</span>
                    {questao.enunciado}
                    <span className="valor-questao">({generatedContent.estrutura_avaliacao.questoes_objetivas.valor_cada} pts)</span>
                  </div>
                  
                  <div className="alternativas">
                    {questao.alternativas?.map((alternativa: string, altIdx: number) => {
                      const letras = ['A', 'B', 'C', 'D', 'E'];
                      return (
                        <div key={altIdx} className="alternativa">
                          <span className="alternativa-letra">( {letras[altIdx]} )</span>
                          <span>{alternativa}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Questões Dissertativas */}
          {generatedContent.estrutura_avaliacao?.questoes_dissertativas?.exemplos && (
            <div className="secao">
              <div className="secao-titulo">
                PARTE II - QUESTÕES DISSERTATIVAS
              </div>
              
              {generatedContent.estrutura_avaliacao.questoes_dissertativas.exemplos.map((questao: any, idx: number) => (
                <div key={idx} className="questao">
                  <div className="questao-enunciado">
                    <span className="questao-numero">{questao.numero}.</span>
                    {questao.enunciado}
                    <span className="valor-questao">({questao.valor} pts)</span>
                  </div>
                  
                  <div className="espaco-resposta">
                    {/* Linhas para resposta */}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Rodapé */}
          <div className="rodape">
            {generatedContent.habilidades_bncc && generatedContent.habilidades_bncc.length > 0 && (
              <div style={{ fontSize: '9pt', marginTop: '10px' }}>
                <strong>Avaliação alinhada à BNCC:</strong><br />
                {generatedContent.habilidades_bncc.map((h: any, idx: number) => (
                  <span key={idx}>
                    {h.codigo}{idx < generatedContent.habilidades_bncc.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </div>
            )}
            <div style={{ marginTop: '15px', fontSize: '9pt' }}>
              <strong>Boa Prova!</strong>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 backdrop-blur-sm bg-black/70"
        onClick={onClose}
      />

      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 pointer-events-none">
        <div className="bg-gray-800 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[95vh] overflow-hidden pointer-events-auto animate-in fade-in zoom-in duration-200 flex flex-col">
          {/* Header */}
          <div className="no-print px-6 py-4 border-b border-gray-700 bg-gray-700/30 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-900/50 flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-indigo-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-100">
                  {step === "form" ? "Gerador de Provas com IA" : "Visualização da Prova"}
                </h2>
                <p className="text-sm text-gray-400">
                  {step === "form"
                    ? "Crie avaliações alinhadas à BNCC em segundos"
                    : "Visualize e baixe sua prova em PDF"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {step === "preview" && (
                <button
                  onClick={() => setStep("form")}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all text-gray-400 hover:text-gray-100 hover:bg-gray-700"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Voltar
                </button>
              )}
              {step === "preview" && (
                <button
                  onClick={handleDownloadPDF}
                  className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all shadow-md"
                >
                  <Download className="w-5 h-5" />
                  Baixar PDF
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-lg transition-all hover:bg-gray-700 text-gray-400 hover:text-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Conteúdo */}
          <div className="flex-1 overflow-y-auto">
            {step === "form" ? (
              // FORMULÁRIO (mantido igual)
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
                {/* ... Seu formulário existente aqui ... */}
                {/* Informações da Escola */}
                <div className="col-span-full bg-blue-900/30 border-blue-800 border rounded-lg p-4">
                  <h3 className="font-bold text-blue-300 mb-3 flex items-center gap-2">
                    <School className="w-5 h-5" />
                    Dados da Instituição
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Escola
                      </label>
                      <div className="w-full rounded-lg border border-gray-700 bg-gray-700/50 text-gray-200 p-3 flex items-center gap-2">
                        <School className="w-4 h-4 text-gray-500" />
                        <span>
                          {activeProfile?.name ||
                            activeProfile?.institution ||
                            "Nenhuma escola selecionada"}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Professor(a)
                      </label>
                      {loadingUser ? (
                        <div className="w-full rounded-lg border border-gray-700 bg-gray-700/50 text-gray-400 p-3 flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Carregando...</span>
                        </div>
                      ) : (
                        <div className="relative">
                          <input
                            type="text"
                            value={formData.professorName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                professorName: e.target.value,
                              })
                            }
                            className="w-full rounded-lg border border-gray-700 bg-gray-700/50 text-gray-100 focus:ring-indigo-400 p-3 focus:ring-2 outline-none pl-10"
                            placeholder="Nome do professor"
                          />
                          <User className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
                        </div>
                      )}
                    </div>
                  </div>

                  {userData && (
                    <div className="mt-3 pt-3 border-t border-blue-800">
                      <p className="text-xs text-blue-300">
                        <strong>Usuário:</strong> {userData.email}
                        {userData.institution && ` • ${userData.institution}`}
                        {userData.city && ` • ${userData.city}`}
                      </p>
                    </div>
                  )}
                </div>

                {/* Título */}
                <div className="col-span-full">
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Título/Tema da Avaliação
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Álgebra e Funções do 1º Grau"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-700 bg-gray-700/50 text-gray-100 focus:ring-indigo-400 p-3 focus:ring-2 outline-none font-medium"
                  />
                </div>

                {/* Turma */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Turma/Série <span className="text-red-500">*</span>
                  </label>
                  {loadingClasses ? (
                    <div className="w-full rounded-lg border border-gray-700 bg-gray-700/50 text-gray-400 p-3 flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Carregando turmas...
                    </div>
                  ) : (
                    <select
                      value={formData.class}
                      onChange={(e) => {
                        setFormData({ ...formData, class: e.target.value });
                      }}
                      className="w-full rounded-lg border border-gray-700 bg-gray-700/50 text-gray-100 focus:ring-indigo-400 p-3 focus:ring-2 outline-none"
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

                {/* Disciplina */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Disciplina <span className="text-red-500">*</span>
                  </label>
                  {!formData.class ? (
                    <div className="w-full rounded-lg border border-gray-700 bg-gray-700/50 text-gray-400 p-3 text-sm flex items-center">
                      <span className="text-gray-400">
                        Selecione uma turma primeiro
                      </span>
                    </div>
                  ) : (
                    <div className="w-full rounded-lg border border-gray-700 bg-gray-700/50 text-gray-200 p-3 flex items-center">
                      <span className="font-medium">
                        {formData.subject || "Carregando..."}
                      </span>
                    </div>
                  )}
                </div>

                {/* Peso */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Pontuação Máxima
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    value={formData.weight}
                    onChange={(e) =>
                      setFormData({ ...formData, weight: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-700 bg-gray-700/50 text-gray-100 focus:ring-indigo-400 p-3 focus:ring-2 outline-none"
                  />
                </div>

                {/* Data */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Data da Aplicação
                  </label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) =>
                      setFormData({ ...formData, dueDate: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-700 bg-gray-700/50 text-gray-100 focus:ring-indigo-400 p-3 focus:ring-2 outline-none"
                  />
                </div>

                {/* Tipos */}
                <div className="col-span-full">
                  <label className="block text-sm font-semibold text-gray-300 mb-3">
                    Tipo de Avaliação
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {types.map((type) => (
                      <button
                        key={type.id}
                        onClick={() =>
                          setFormData({ ...formData, type: type.id })
                        }
                        className={`p-3 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                          formData.type === type.id
                            ? "border-indigo-500 bg-indigo-900/40 text-indigo-400 shadow-sm"
                            : "border-gray-700 hover:border-gray-600 bg-gray-700/30 text-gray-400"
                        }`}
                      >
                        <type.icon className="w-5 h-5" />
                        <span className="text-xs font-bold text-center">
                          {type.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Botão Gerar */}
                <div className="col-span-full">
                  <button
                    onClick={handleGenerateWithAI}
                    disabled={
                      isGenerating ||
                      !formData.title ||
                      !formData.subject ||
                      !formData.class
                    }
                    className="w-full py-4 px-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        Gerando prova com IA...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-6 h-6" />
                        Gerar Prova Completa com IA
                      </>
                    )}
                  </button>
                  {error && (
                    <p className="text-sm mt-3 text-center font-medium text-red-400">
                      {error}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              // PREVIEW - Visualização da Prova
              <div className="flex flex-col">
                <div className="no-print p-6 border-b border-gray-700 bg-gray-800/50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-200">
                      Pré-visualização da Prova
                    </h3>
                    <div className="flex gap-2">
                      <button
                        onClick={handleDownloadPDF}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        Gerar PDF
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400">
                    Clique em "Gerar PDF" para abrir uma nova janela com a prova formatada para impressão.
                  </p>
                </div>

                {/* Container da pré-visualização com scroll */}
                <div className="flex-1 overflow-auto">
                  {renderPreview()}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}