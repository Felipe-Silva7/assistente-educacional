import React, { useState } from 'react';
import { 
  Sparkles, FileText, CheckCircle, X, Download, Copy, 
  RefreshCw, Save, Upload, Clock, Target, AlertCircle, 
  ThumbsUp, Edit, MessageSquare, BarChart3, Users, 
  Brain, Award, Lightbulb, FileCheck, TrendingUp 
} from 'lucide-react';

interface CorrectActivitiesAIProps {
  onClose?: () => void;
  onSave?: (correction: any) => void;
}

type Step = 'upload' | 'config' | 'processing' | 'results';
type SubjectType = 'math' | 'language' | 'science' | 'history' | 'general';
type CorrectionMode = 'detailed' | 'rubric' | 'quick' | 'personalized';

const subjectOptions = [
  { value: 'math', label: 'Matemática', color: '#1967d2' },
  { value: 'language', label: 'Português', color: '#d93025' },
  { value: 'science', label: 'Ciências', color: '#188038' },
  { value: 'history', label: 'História', color: '#f9ab00' },
  { value: 'general', label: 'Geral', color: '#5f6368' },
];

const correctionModeOptions = [
  { value: 'detailed', label: 'Detalhada', description: 'Feedback extenso', icon: FileCheck, color: '#1967d2' },
  { value: 'rubric', label: 'Por Rubrica', description: 'Critérios predefinidos', icon: Target, color: '#188038' },
  { value: 'quick', label: 'Rápida', description: 'Correção objetiva', icon: Clock, color: '#9334e6' },
  { value: 'personalized', label: 'Personalizada', description: 'Adaptado ao perfil', icon: Users, color: '#f9ab00' },
];

const checkboxOptions = [
  { id: 'feedback', label: 'Feedback Detalhado', description: 'Comentários por questão' },
  { id: 'suggestions', label: 'Sugestões de Melhoria', description: 'Pontos para aprimorar' },
  { id: 'mistakes', label: 'Erros Comuns', description: 'Identificar padrões' },
  { id: 'tips', label: 'Dicas de Melhoria', description: 'Sugestões práticas' },
];

export default function CorrectActivitiesAI({ onClose, onSave }: CorrectActivitiesAIProps) {
  // Estados
  const [step, setStep] = useState<Step>('upload');
  const [correctionResult, setCorrectionResult] = useState<any>(null);
  const [selectedStudent, setSelectedStudent] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [uploadedText, setUploadedText] = useState('');
  
  const [formData, setFormData] = useState({
    activityTitle: '',
    subject: 'general' as SubjectType,
    maxScore: 10,
    correctionMode: 'detailed' as CorrectionMode,
    includeFeedback: true,
    includeSuggestions: true,
    includeCommonMistakes: true,
    includeImprovementTips: true,
    customRubric: '',
  });

  // Handlers
  const handleChange = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) setUploadedFiles(prev => [...prev, ...Array.from(files)]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const pasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUploadedText(text);
    } catch {
      alert('Não foi possível acessar a área de transferência.');
    }
  };

  const startCorrection = () => {
    if (!uploadedFiles.length && !uploadedText.trim()) {
      alert('Por favor, envie arquivos ou texto para corrigir.');
      return;
    }
    setStep('config');
  };

  const processCorrection = () => {
    setStep('processing');
    
    setTimeout(() => {
      const mockStudents = Array.from({ length: uploadedFiles.length || 1 }, (_, i) => ({
        id: i + 1,
        name: uploadedFiles[i] ? `Aluno ${i + 1}` : 'Resposta de Exemplo',
        score: Math.floor(Math.random() * (formData.maxScore * 10)) / 10,
        timeSpent: `${Math.floor(Math.random() * 30) + 10} minutos`,
        corrections: generateMockCorrections(),
      }));

      const mockCorrection = {
        id: Date.now().toString(),
        activityTitle: formData.activityTitle || 'Atividade de Correção',
        students: mockStudents,
        maxScore: formData.maxScore,
        averageScore: mockStudents.reduce((acc, s) => acc + s.score, 0) / mockStudents.length,
        totalStudents: mockStudents.length,
      };

      setCorrectionResult(mockCorrection);
      setStep('results');
    }, 3000);
  };

  const generateMockCorrections = () => [
    {
      question: 'Questão 1',
      answer: 'Resposta do aluno...',
      feedback: 'Boa resposta! Compreensão do conceito demonstrada.',
      score: Math.floor(Math.random() * 3) + 1,
      maxScore: 3,
      suggestions: 'Poderia ter incluído um exemplo adicional.'
    },
    {
      question: 'Questão 2',
      answer: 'Resposta do aluno...',
      feedback: 'Resposta parcialmente correta. Pequeno erro de cálculo.',
      score: Math.floor(Math.random() * 3) + 1,
      maxScore: 3,
      suggestions: 'Revisar o passo 3 do cálculo.'
    },
    {
      question: 'Questão 3',
      answer: 'Resposta do aluno...',
      feedback: 'Excelente! Resposta completa e bem estruturada.',
      score: Math.floor(Math.random() * 3) + 1,
      maxScore: 3,
      suggestions: null
    }
  ];

  const saveCorrection = () => {
    if (correctionResult && onSave) onSave(correctionResult);
    alert('Correção salva com sucesso!');
  };

  const copyFeedback = (studentIndex: number) => {
    const student = correctionResult.students[studentIndex];
    const feedback = `Feedback para ${student.name}:\nNota: ${student.score}/${correctionResult.maxScore}`;
    navigator.clipboard.writeText(feedback);
    alert('Feedback copiado!');
  };

  const regenerate = () => {
    setStep('upload');
    setCorrectionResult(null);
    setSelectedStudent(0);
    setUploadedFiles([]);
    setUploadedText('');
  };

  // Componentes auxiliares
  const ScoreBar = ({ score, maxScore }: { score: number; maxScore: number }) => {
    const percentage = (score / maxScore) * 100;
    const color = percentage >= 80 ? '#188038' : percentage >= 60 ? '#f9ab00' : '#d93025';
    
    return (
      <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold text-black">{score.toFixed(1)}/{maxScore}</span>
        </div>
      </div>
    );
  };

  const Section = ({ title, icon: Icon, children }: any) => (
    <div className="mb-8">
      <h4 className="font-bold mb-4 flex items-center gap-2" style={{ color: '#202124' }}>
        <Icon className="w-5 h-5" /> {title}
      </h4>
      {children}
    </div>
  );

  const Card = ({ children, className = '' }: any) => (
    <div className={`p-4 rounded-xl border ${className}`} style={{ borderColor: '#e0e0e0', backgroundColor: '#f8f9fa' }}>
      {children}
    </div>
  );

  // Renderização condicional
  const renderUploadStep = () => (
    <div className="p-6">
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: '#202124' }}>
            <Upload className="w-5 h-5" /> Enviar Atividades
          </h3>
          
          <div 
            className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer hover:bg-gray-50 transition mb-4"
            style={{ borderColor: '#dadce0' }}
            onClick={() => document.getElementById('file-upload')?.click()}
          >
            <Upload className="w-12 h-12 mx-auto mb-4" style={{ color: '#5f6368' }} />
            <p className="font-medium mb-2" style={{ color: '#202124' }}>Arraste e solte arquivos</p>
            <input id="file-upload" type="file" multiple className="hidden" onChange={handleFileUpload} />
            <button className="px-4 py-2 rounded-lg font-medium text-white" style={{ backgroundColor: '#1967d2' }}>
              Selecionar Arquivos
            </button>
          </div>

          {uploadedFiles.length > 0 && (
            <div className="mt-4">
              <h4 className="font-medium mb-2" style={{ color: '#202124' }}>Arquivos carregados:</h4>
              {uploadedFiles.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg mb-2" style={{ borderColor: '#e0e0e0' }}>
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5" style={{ color: '#1967d2' }} />
                    <div>
                      <p className="font-medium text-sm" style={{ color: '#202124' }}>{file.name}</p>
                      <p className="text-xs" style={{ color: '#5f6368' }}>{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button onClick={() => removeFile(index)} className="p-1 hover:bg-gray-100 rounded">
                    <X className="w-4 h-4" style={{ color: '#d93025' }} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: '#202124' }}>
            <Edit className="w-5 h-5" /> Ou Cole o Texto
          </h3>
          
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium" style={{ color: '#202124' }}>Cole as respostas dos alunos</label>
              <button onClick={pasteFromClipboard} className="text-sm flex items-center gap-1 px-3 py-1 rounded-lg hover:bg-gray-100 transition" style={{ color: '#1967d2' }}>
                <Copy className="w-3 h-3" /> Colar
              </button>
            </div>
            <textarea
              value={uploadedText}
              onChange={(e) => setUploadedText(e.target.value)}
              rows={10}
              className="w-full p-4 border rounded-lg focus:outline-none focus:ring-2 transition resize-none"
              style={{ borderColor: '#dadce0', color: '#202124' }}
              placeholder="Cole aqui as respostas dos alunos..."
            />
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>Título da Atividade</label>
              <input
                type="text"
                value={formData.activityTitle}
                onChange={(e) => handleChange('activityTitle', e.target.value)}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                style={{ borderColor: '#dadce0', color: '#202124' }}
                placeholder="Ex: Prova de Matemática"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>Matéria</label>
                <select
                  value={formData.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                  style={{ borderColor: '#dadce0', color: '#202124' }}
                >
                  {subjectOptions.map(subject => (
                    <option key={subject.value} value={subject.value}>{subject.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>Pontuação Máxima</label>
                <input
                  type="number"
                  value={formData.maxScore}
                  onChange={(e) => handleChange('maxScore', parseInt(e.target.value) || 10)}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                  style={{ borderColor: '#dadce0', color: '#202124' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={startCorrection}
          disabled={!uploadedFiles.length && !uploadedText.trim()}
          className="flex items-center gap-3 px-6 py-3 rounded-xl text-white font-medium transition hover:shadow-lg disabled:opacity-50"
          style={{ backgroundColor: '#1967d2' }}
        >
          <FileCheck className="w-5 h-5" /> Continuar
        </button>
      </div>
    </div>
  );

  const renderConfigStep = () => (
    <div className="p-6">
      <h3 className="text-xl font-bold mb-6" style={{ color: '#202124' }}>Configurar Correção</h3>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="md:col-span-2">
          <Section title="Modo de Correção" icon={Target}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {correctionModeOptions.map(mode => {
                const Icon = mode.icon;
                return (
                  <button
                    key={mode.value}
                    onClick={() => handleChange('correctionMode', mode.value)}
                    className={`p-4 rounded-xl border-2 transition text-left ${
                      formData.correctionMode === mode.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-8 h-8 mb-3" style={{ color: formData.correctionMode === mode.value ? mode.color : '#5f6368' }} />
                    <h5 className="font-bold mb-1" style={{ color: formData.correctionMode === mode.value ? mode.color : '#202124' }}>
                      {mode.label}
                    </h5>
                    <p className="text-xs" style={{ color: '#5f6368' }}>{mode.description}</p>
                  </button>
                );
              })}
            </div>
          </Section>
        </div>

        <div>
          <Section title="Opções de Feedback" icon={MessageSquare}>
            <div className="space-y-3">
              {checkboxOptions.map(option => (
                <label key={option.id} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition" style={{ borderColor: '#e0e0e0' }}>
                  <input
                    type="checkbox"
                    checked={formData[option.id as keyof typeof formData] as boolean}
                    onChange={(e) => handleChange(option.id as keyof typeof formData, e.target.checked)}
                    className="w-4 h-4 rounded"
                  />
                  <div>
                    <p className="font-medium text-sm" style={{ color: '#202124' }}>{option.label}</p>
                    <p className="text-xs" style={{ color: '#5f6368' }}>{option.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </Section>
        </div>

        <div>
          <Section title="Rubrica (Opcional)" icon={FileText}>
            <div className="p-4 border rounded-lg" style={{ borderColor: '#e0e0e0', backgroundColor: '#f8f9fa' }}>
              <textarea
                value={formData.customRubric}
                onChange={(e) => handleChange('customRubric', e.target.value)}
                rows={4}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                style={{ borderColor: '#dadce0', color: '#202124' }}
                placeholder="Descreva os critérios de correção..."
              />
            </div>
          </Section>
        </div>
      </div>

      <Card className="mb-8">
        <div className="grid md:grid-cols-4 gap-4 text-sm">
          <div><span style={{ color: '#5f6368' }}>Arquivos:</span> {uploadedFiles.length || 1}</div>
          <div><span style={{ color: '#5f6368' }}>Matéria:</span> {subjectOptions.find(s => s.value === formData.subject)?.label}</div>
          <div><span style={{ color: '#5f6368' }}>Pontuação:</span> {formData.maxScore}</div>
          <div><span style={{ color: '#5f6368' }}>Modo:</span> {correctionModeOptions.find(m => m.value === formData.correctionMode)?.label}</div>
        </div>
      </Card>

      <div className="flex justify-between">
        <button onClick={() => setStep('upload')} className="px-6 py-3 rounded-xl font-medium hover:shadow-md" style={{ backgroundColor: '#f1f3f4', color: '#5f6368' }}>
          Voltar
        </button>
        <button onClick={processCorrection} className="flex items-center gap-3 px-6 py-3 rounded-xl text-white font-medium hover:shadow-lg" style={{ backgroundColor: '#188038' }}>
          <Sparkles className="w-5 h-5" /> Iniciar Correção
        </button>
      </div>
    </div>
  );

  const renderProcessingStep = () => (
    <div className="p-12 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6" style={{ backgroundColor: '#e6f4ea' }}>
        <Brain className="w-8 h-8 animate-pulse" style={{ color: '#188038' }} />
      </div>
      <h3 className="text-xl font-bold mb-3" style={{ color: '#202124' }}>Processando...</h3>
      <p className="text-sm mb-6" style={{ color: '#5f6368' }}>IA analisando atividades e gerando feedback</p>
      <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden mx-auto">
        <div className="h-full rounded-full" style={{ 
          width: '100%',
          background: 'linear-gradient(90deg, #188038 0%, #34a853 50%, #188038 100%)',
          backgroundSize: '200% 100%',
          animation: 'loading 2s ease-in-out infinite'
        }} />
      </div>
    </div>
  );

  const renderResultsStep = () => {
    if (!correctionResult) return null;
    const student = correctionResult.students[selectedStudent];

    return (
      <div className="p-6">
        <div className="mb-8">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3" style={{ backgroundColor: '#e6f4ea' }}>
              <CheckCircle className="w-4 h-4" style={{ color: '#188038' }} /> Correção Concluída
            </div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: '#202124' }}>{correctionResult.activityTitle}</h3>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" style={{ color: '#5f6368' }} /> {correctionResult.totalStudents} atividades
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4" style={{ color: '#5f6368' }} /> Média: {correctionResult.averageScore.toFixed(1)}/{correctionResult.maxScore}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <h4 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#202124' }}>
                <BarChart3 className="w-5 h-5" /> Estatísticas
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between"><span style={{ color: '#5f6368' }}>Média:</span> <span className="font-medium" style={{ color: '#202124' }}>{correctionResult.averageScore.toFixed(1)}/{correctionResult.maxScore}</span></div>
                <div className="flex justify-between"><span style={{ color: '#5f6368' }}>Taxa de Conclusão:</span> <span className="font-medium" style={{ color: '#202124' }}>100%</span></div>
                <div className="flex justify-between"><span style={{ color: '#5f6368' }}>Tempo Médio:</span> <span className="font-medium" style={{ color: '#202124' }}>25 minutos</span></div>
              </div>
            </Card>

            <Card>
              <h4 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#202124' }}>
                <ThumbsUp className="w-5 h-5" /> Pontos Fortes
              </h4>
              <ul className="space-y-1">
                {['Compreensão dos conceitos', 'Organização das respostas', 'Uso de terminologia'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                    <span className="text-sm" style={{ color: '#202124' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <h4 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#202124' }}>
                <AlertCircle className="w-5 h-5" /> Para Melhorar
              </h4>
              <ul className="space-y-1">
                {['Detalhamento das respostas', 'Cálculos específicos', 'Justificativa completa'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                    <span className="text-sm" style={{ color: '#202124' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Section title="Correções por Aluno" icon={Users}>
            <div className="flex items-center justify-between mb-4">
              <select value={selectedStudent} onChange={(e) => setSelectedStudent(parseInt(e.target.value))} className="p-2 border rounded-lg" style={{ borderColor: '#dadce0', color: '#202124' }}>
                {correctionResult.students.map((s: any, i: number) => (
                  <option key={s.id} value={i}>{s.name} ({s.score}/{correctionResult.maxScore})</option>
                ))}
              </select>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-4">
                <Card>
                  <h5 className="font-bold mb-3" style={{ color: '#202124' }}>{student.name}</h5>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm" style={{ color: '#5f6368' }}>Nota Final:</span>
                        <span className="font-bold text-green-700">{student.score}/{correctionResult.maxScore}</span>
                      </div>
                      <ScoreBar score={student.score} maxScore={correctionResult.maxScore} />
                    </div>
                  </div>
                </Card>

                <Card>
                  <h5 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#202124' }}>
                    <MessageSquare className="w-5 h-5" /> Feedback
                  </h5>
                  <p className="text-sm mb-4" style={{ color: '#202124' }}>Parabéns pelo esforço! Você demonstrou boa compreensão dos conceitos.</p>
                  <button onClick={() => copyFeedback(selectedStudent)} className="flex items-center gap-2 px-3 py-1 rounded-lg text-sm hover:shadow-sm bg-blue-100 text-blue-700">
                    <Copy className="w-3 h-3" /> Copiar
                  </button>
                </Card>
              </div>

              <div className="md:col-span-2">
                <h5 className="font-bold mb-4" style={{ color: '#202124' }}>Correção por Questão</h5>
                <div className="space-y-4">
                  {student.corrections.map((correction: any, i: number) => (
                    <Card key={i}>
                      <div className="flex justify-between items-start mb-3">
                        <h6 className="font-bold" style={{ color: '#202124' }}>{correction.question}</h6>
                        <span className="font-bold px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                          {correction.score}/{correction.maxScore}
                        </span>
                      </div>
                      <p className="text-sm mb-2 font-medium" style={{ color: '#5f6368' }}>Resposta:</p>
                      <p className="text-sm p-2 rounded-lg border bg-white mb-3" style={{ borderColor: '#e0e0e0', color: '#202124' }}>{correction.answer}</p>
                      <p className="text-sm" style={{ color: '#202124' }}>{correction.feedback}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </Section>
        </div>

        <div className="border-t pt-6" style={{ borderColor: '#e0e0e0' }}>
          <div className="flex flex-wrap gap-3">
            <button onClick={saveCorrection} className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium hover:shadow-md bg-green-100 text-green-700">
              <Save className="w-4 h-4" /> Salvar
            </button>
            <button onClick={() => alert('Exportado!')} className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium hover:shadow-md bg-blue-100 text-blue-700">
              <Download className="w-4 h-4" /> Exportar
            </button>
            <button onClick={regenerate} className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium hover:shadow-md bg-red-100 text-red-700 ml-auto">
              <RefreshCw className="w-4 h-4" /> Nova Correção
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b flex items-center justify-between" style={{ borderColor: '#e0e0e0' }}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-100">
              <FileCheck className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Corrigir Atividades com IA</h2>
              <p className="text-sm text-gray-600">Correção automática com feedback personalizado</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          {step === 'upload' && renderUploadStep()}
          {step === 'config' && renderConfigStep()}
          {step === 'processing' && renderProcessingStep()}
          {step === 'results' && renderResultsStep()}
        </div>

        {/* Footer */}
        <div className="p-4 border-t flex justify-between items-center" style={{ borderColor: '#e0e0e0' }}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-green-100">
              <Lightbulb className="w-4 h-4 text-green-600" />
            </div>
            <span className="text-sm text-gray-600">
              {step === 'upload' && 'Envie atividades para iniciar correção automática'}
              {step === 'config' && 'Configure como deseja que a correção seja realizada'}
              {step === 'processing' && 'Processando... Isso pode levar alguns segundos'}
              {step === 'results' && 'Correção concluída! Revise os resultados'}
            </span>
          </div>
          
          {step === 'results' && (
            <button onClick={onClose} className="px-4 py-2 rounded-lg font-medium hover:bg-gray-100 text-gray-600">
              Fechar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}