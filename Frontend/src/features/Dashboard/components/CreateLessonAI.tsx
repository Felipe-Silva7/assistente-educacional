import React, { useState } from 'react';
import { 
  Sparkles, 
  BookOpen, 
  Clock, 
  Target, 
  Users,
  Download,
  Copy,
  RefreshCw,
  X,
  Save,
  CheckCircle,
  FileText,
  Video,
  Image,
  Link,
  Brain,
  Lightbulb,
  Wand2
} from 'lucide-react';

interface CreateLessonAIProps {
  onClose?: () => void;
  onSave?: (lesson: any) => void;
}

type LessonType = 'expository' | 'discussion' | 'practical' | 'project' | 'hybrid';
type Difficulty = 'basic' | 'intermediate' | 'advanced';
type Duration = '45' | '60' | '90' | '120';

export default function CreateLessonAI({ onClose, onSave }: CreateLessonAIProps) {
  const [step, setStep] = useState<'form' | 'loading' | 'result'>('form');
  const [generatedLesson, setGeneratedLesson] = useState<any>(null);
  const [customizing, setCustomizing] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    grade: '9º Ano',
    topic: '',
    objectives: '',
    lessonType: 'hybrid' as LessonType,
    duration: '60' as Duration,
    difficulty: 'intermediate' as Difficulty,
    studentsCount: 30,
    includeActivities: true,
    includeMaterials: true,
    includeAssessment: true,
    customInstructions: '',
  });

  const gradeOptions = ['6º Ano', '7º Ano', '8º Ano', '9º Ano', '1º EM', '2º EM', '3º EM'];
  const subjectOptions = [
    'Matemática', 'Português', 'Ciências', 'História', 'Geografia',
    'Física', 'Química', 'Biologia', 'Inglês', 'Artes', 'Educação Física'
  ];
  const lessonTypeOptions = [
    { value: 'expository', label: 'Expositiva', icon: FileText },
    { value: 'discussion', label: 'Discussão', icon: Users },
    { value: 'practical', label: 'Prática', icon: Wand2 },
    { value: 'project', label: 'Projeto', icon: Lightbulb },
    { value: 'hybrid', label: 'Híbrida', icon: Sparkles },
  ];

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerateLesson = async () => {
    setStep('loading');
    
    // Simulação de requisição à API de IA
    setTimeout(() => {
      const mockLesson = {
        id: Date.now().toString(),
        title: formData.title || `Aula sobre ${formData.topic || 'Matemática'}`,
        subject: formData.subject || 'Matemática',
        grade: formData.grade,
        topic: formData.topic,
        objectives: formData.objectives ? formData.objectives.split('\n') : [
          'Compreender os conceitos fundamentais',
          'Aplicar o conhecimento em situações práticas',
          'Desenvolver pensamento crítico sobre o tema'
        ],
        duration: parseInt(formData.duration),
        difficulty: formData.difficulty,
        lessonType: formData.lessonType,
        
        // Plano de aula gerado pela IA
        lessonPlan: {
          introduction: {
            title: 'Introdução (10 minutos)',
            description: 'Apresentação do tema e ativação do conhecimento prévio dos alunos através de questionamentos e exemplos do cotidiano.',
            activities: [
              'Apresentação do objetivo da aula',
              'Discussão inicial sobre o tema',
              'Levantamento de conhecimentos prévios'
            ]
          },
          development: {
            title: 'Desenvolvimento (35 minutos)',
            description: 'Exposição dos conceitos principais com exemplos práticos e interação com os alunos.',
            activities: [
              'Explicação teórica dos conceitos',
              'Exemplos práticos resolvidos',
              'Discussão em pequenos grupos',
              'Resolução de exercícios guiados'
            ]
          },
          practice: {
            title: 'Prática (10 minutos)',
            description: 'Aplicação dos conceitos aprendidos em atividades práticas.',
            activities: [
              'Exercícios individuais',
              'Trabalho em duplas',
              'Desafios práticos'
            ]
          },
          conclusion: {
            title: 'Conclusão (5 minutos)',
            description: 'Síntese dos pontos principais e verificação da aprendizagem.',
            activities: [
              'Revisão dos conceitos',
              'Aplicação em situação real',
              'Preparação para próxima aula'
            ]
          }
        },
        
        // Atividades sugeridas
        activities: [
          {
            title: 'Quiz Interativo',
            description: 'Quiz com perguntas sobre o conteúdo da aula',
            duration: 15,
            type: 'assessment'
          },
          {
            title: 'Trabalho em Grupo',
            description: 'Resolução de problema em pequenos grupos',
            duration: 20,
            type: 'collaborative'
          },
          {
            title: 'Exercícios Práticos',
            description: 'Lista de exercícios para fixação',
            duration: 25,
            type: 'practice'
          }
        ],
        
        // Materiais necessários
        materials: [
          'Projetor e computador',
          'Quadro branco e marcadores',
          'Folhas de exercícios',
          'Calculadoras (se necessário)',
          'Material didático complementar'
        ],
        
        // Avaliação
        assessment: {
          formative: [
            'Observação durante as atividades',
            'Participação nas discussões',
            'Resolução dos exercícios em sala'
          ],
          summative: [
            'Quiz ao final da aula',
            'Tarefa para casa',
            'Projeto prático'
          ]
        },
        
        // Diferenciação
        differentiation: {
          forStruggling: [
            'Explicação adicional com exemplos mais simples',
            'Tempo extra para atividades',
            'Grupos de apoio'
          ],
          forAdvanced: [
            'Problemas desafiadores adicionais',
            'Pesquisa complementar',
            'Liderança em grupos'
          ]
        },
        
        // Recursos tecnológicos
        techResources: [
          'Apresentação em PowerPoint/Google Slides',
          'Vídeos educativos (3-5 minutos)',
          'Plataforma de quiz online',
          'Ferramentas de colaboração online'
        ],
        
        // Palavras-chave
        keywords: [formData.subject, formData.topic, 'ensino fundamental', 'atividade prática'].filter(Boolean),
        
        // Metadados
        createdAt: new Date().toISOString(),
        aiGenerated: true,
        estimatedPreparationTime: '45-60 minutos'
      };
      
      setGeneratedLesson(mockLesson);
      setStep('result');
    }, 2500);
  };

  const handleSaveLesson = () => {
    if (generatedLesson && onSave) {
      onSave(generatedLesson);
    }
    alert('Aula salva com sucesso!');
  };

  const handleCopyLesson = () => {
    const lessonText = `
AULA: ${generatedLesson.title}
MATÉRIA: ${generatedLesson.subject}
SÉRIE: ${generatedLesson.grade}
DURAÇÃO: ${generatedLesson.duration} minutos

OBJETIVOS:
${generatedLesson.objectives.map((obj: string, i: number) => `${i + 1}. ${obj}`).join('\n')}

PLANO DE AULA:
${Object.values(generatedLesson.lessonPlan).map((section: any) => `
${section.title}
${section.description}
Atividades: ${section.activities.join(', ')}
`).join('\n')}

ATIVIDADES:
${generatedLesson.activities.map((act: any) => `• ${act.title}: ${act.description} (${act.duration} minutos)`).join('\n')}

MATERIAIS:
${generatedLesson.materials.map((mat: string) => `• ${mat}`).join('\n')}
    `;
    
    navigator.clipboard.writeText(lessonText);
    alert('Conteúdo da aula copiado para a área de transferência!');
  };

  const handleDownloadLesson = () => {
    const lessonData = {
      ...generatedLesson,
      exportDate: new Date().toISOString(),
      format: 'EduAI Lesson Plan'
    };
    
    const blob = new Blob([JSON.stringify(lessonData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aula-${generatedLesson.topic || 'gerada'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRegenerate = () => {
    setStep('form');
    setGeneratedLesson(null);
  };

  const handleCustomize = () => {
    setCustomizing(true);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b flex items-center justify-between" style={{ borderColor: '#e0e0e0' }}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#e8f0fe' }}>
              <Brain className="w-6 h-6" style={{ color: '#1967d2' }} />
            </div>
            <div>
              <h2 className="text-2xl font-bold" style={{ color: '#202124' }}>Criar Aula com IA</h2>
              <p className="text-sm" style={{ color: '#5f6368' }}>Gere planos de aula personalizados em minutos</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-5 h-5" style={{ color: '#5f6368' }} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          {step === 'form' && (
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Título e Matéria */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    Título da Aula *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: '#dadce0', color: '#202124' }}
                    placeholder="Ex: Introdução às Frações"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    Matéria *
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: '#dadce0', color: '#202124' }}
                  >
                    <option value="">Selecione uma matéria</option>
                    {subjectOptions.map(subject => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                </div>

                {/* Série e Duração */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    Série/Turma *
                  </label>
                  <select
                    value={formData.grade}
                    onChange={(e) => handleChange('grade', e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: '#dadce0', color: '#202124' }}
                  >
                    {gradeOptions.map(grade => (
                      <option key={grade} value={grade}>{grade}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    Duração *
                  </label>
                  <select
                    value={formData.duration}
                    onChange={(e) => handleChange('duration', e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: '#dadce0', color: '#202124' }}
                  >
                    <option value="45">45 minutos</option>
                    <option value="60">60 minutos</option>
                    <option value="90">90 minutos</option>
                    <option value="120">120 minutos</option>
                  </select>
                </div>

                {/* Tópico e Dificuldade */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    Tópico Principal *
                  </label>
                  <input
                    type="text"
                    value={formData.topic}
                    onChange={(e) => handleChange('topic', e.target.value)}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: '#dadce0', color: '#202124' }}
                    placeholder="Ex: Frações equivalentes, Equações de 1º grau..."
                  />
                </div>

                {/* Objetivos de Aprendizado */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    Objetivos de Aprendizado
                  </label>
                  <textarea
                    value={formData.objectives}
                    onChange={(e) => handleChange('objectives', e.target.value)}
                    rows={3}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: '#dadce0', color: '#202124' }}
                    placeholder="Descreva o que os alunos devem aprender nesta aula..."
                  />
                </div>

                {/* Tipo de Aula */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    Tipo de Aula *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {lessonTypeOptions.map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() => handleChange('lessonType', type.value)}
                          className={`p-4 rounded-xl border-2 transition flex flex-col items-center gap-2 ${
                            formData.lessonType === type.value 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <Icon className="w-5 h-5" style={{ color: formData.lessonType === type.value ? '#1967d2' : '#5f6368' }} />
                          <span className="text-sm font-medium" style={{ color: formData.lessonType === type.value ? '#1967d2' : '#202124' }}>
                            {type.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Configurações Adicionais */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    Configurações Adicionais
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition" style={{ borderColor: '#e0e0e0' }}>
                      <input
                        type="checkbox"
                        checked={formData.includeActivities}
                        onChange={(e) => handleChange('includeActivities', e.target.checked)}
                        className="w-4 h-4 rounded"
                      />
                      <div>
                        <p className="font-medium text-sm" style={{ color: '#202124' }}>Incluir Atividades</p>
                        <p className="text-xs" style={{ color: '#5f6368' }}>Exercícios e dinâmicas</p>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition" style={{ borderColor: '#e0e0e0' }}>
                      <input
                        type="checkbox"
                        checked={formData.includeMaterials}
                        onChange={(e) => handleChange('includeMaterials', e.target.checked)}
                        className="w-4 h-4 rounded"
                      />
                      <div>
                        <p className="font-medium text-sm" style={{ color: '#202124' }}>Lista de Materiais</p>
                        <p className="text-xs" style={{ color: '#5f6368' }}>Recursos necessários</p>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition" style={{ borderColor: '#e0e0e0' }}>
                      <input
                        type="checkbox"
                        checked={formData.includeAssessment}
                        onChange={(e) => handleChange('includeAssessment', e.target.checked)}
                        className="w-4 h-4 rounded"
                      />
                      <div>
                        <p className="font-medium text-sm" style={{ color: '#202124' }}>Avaliação</p>
                        <p className="text-xs" style={{ color: '#5f6368' }}>Critérios de avaliação</p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Instruções Personalizadas */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    Instruções Personalizadas (Opcional)
                  </label>
                  <textarea
                    value={formData.customInstructions}
                    onChange={(e) => handleChange('customInstructions', e.target.value)}
                    rows={2}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: '#dadce0', color: '#202124' }}
                    placeholder="Ex: Foco em aprendizagem baseada em projetos, usar exemplos do cotidiano..."
                  />
                </div>
              </div>

              {/* Botão Gerar */}
              <div className="flex justify-end">
                <button
                  onClick={handleGenerateLesson}
                  disabled={!formData.subject || !formData.topic}
                  className="flex items-center gap-3 px-6 py-3 rounded-xl text-white font-medium transition hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: '#1967d2' }}
                >
                  <Sparkles className="w-5 h-5" />
                  Gerar Plano de Aula com IA
                </button>
              </div>
            </div>
          )}

          {step === 'loading' && (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6" style={{ backgroundColor: '#e8f0fe' }}>
                <Brain className="w-8 h-8 animate-pulse" style={{ color: '#1967d2' }} />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: '#202124' }}>Gerando sua aula...</h3>
              <p className="text-sm mb-6" style={{ color: '#5f6368' }}>
                Nossa IA está criando um plano de aula personalizado para você
              </p>
              <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden mx-auto">
                <div 
                  className="h-full rounded-full"
                  style={{ 
                    width: '100%',
                    background: 'linear-gradient(90deg, #1967d2 0%, #4a8aff 50%, #1967d2 100%)',
                    backgroundSize: '200% 100%',
                    animation: 'loading 2s ease-in-out infinite'
                  }}
                ></div>
              </div>
              <style>
                {`
                  @keyframes loading {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
                  }
                `}
              </style>
            </div>
          )}

          {step === 'result' && generatedLesson && (
            <div className="p-6">
              {/* Cabeçalho da Aula Gerada */}
              <div className="mb-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3" style={{ backgroundColor: '#e6f4ea' }}>
                      <CheckCircle className="w-4 h-4" style={{ color: '#188038' }} />
                      <span className="text-sm font-medium" style={{ color: '#188038' }}>Aula Gerada com IA</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2" style={{ color: '#202124' }}>{generatedLesson.title}</h3>
                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" style={{ color: '#5f6368' }} />
                        <span className="text-sm" style={{ color: '#5f6368' }}>{generatedLesson.subject} • {generatedLesson.grade}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" style={{ color: '#5f6368' }} />
                        <span className="text-sm" style={{ color: '#5f6368' }}>{generatedLesson.duration} minutos</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4" style={{ color: '#5f6368' }} />
                        <span className="text-sm" style={{ color: '#5f6368' }}>Dificuldade: {generatedLesson.difficulty}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Objetivos */}
                <div className="mb-6">
                  <h4 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#202124' }}>
                    <Target className="w-5 h-5" />
                    Objetivos de Aprendizado
                  </h4>
                  <ul className="space-y-2">
                    {generatedLesson.objectives.map((objective: string, index: number) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: '#e8f0fe' }}>
                          <span className="text-xs font-medium" style={{ color: '#1967d2' }}>{index + 1}</span>
                        </div>
                        <span style={{ color: '#202124' }}>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Plano de Aula */}
                <div className="mb-6">
                  <h4 className="font-bold mb-4 flex items-center gap-2" style={{ color: '#202124' }}>
                    <BookOpen className="w-5 h-5" />
                    Plano de Aula
                  </h4>
                  <div className="space-y-4">
                    {Object.values(generatedLesson.lessonPlan).map((section: any, index: number) => (
                      <div key={index} className="p-4 rounded-xl border" style={{ borderColor: '#e0e0e0', backgroundColor: '#f8f9fa' }}>
                        <h5 className="font-bold mb-2 text-lg" style={{ color: '#1967d2' }}>{section.title}</h5>
                        <p className="mb-3" style={{ color: '#5f6368' }}>{section.description}</p>
                        <div>
                          <span className="text-sm font-medium mb-2 block" style={{ color: '#202124' }}>Atividades:</span>
                          <ul className="space-y-2">
                            {section.activities.map((activity: string, i: number) => (
                              <li key={i} className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#1967d2' }}></div>
                                <span style={{ color: '#202124' }}>{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Materiais e Atividades */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h4 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#202124' }}>
                      <FileText className="w-5 h-5" />
                      Materiais Necessários
                    </h4>
                    <div className="p-4 rounded-xl border" style={{ borderColor: '#e0e0e0', backgroundColor: '#f8f9fa' }}>
                      <ul className="space-y-2">
                        {generatedLesson.materials.map((material: string, index: number) => (
                          <li key={index} className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#188038' }}></div>
                            <span style={{ color: '#202124' }}>{material}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#202124' }}>
                      <Wand2 className="w-5 h-5" />
                      Atividades Sugeridas
                    </h4>
                    <div className="space-y-3">
                      {generatedLesson.activities.map((activity: any, index: number) => (
                        <div key={index} className="p-3 rounded-lg border" style={{ borderColor: '#e0e0e0', backgroundColor: '#f8f9fa' }}>
                          <div className="flex items-start justify-between mb-1">
                            <span className="font-medium" style={{ color: '#202124' }}>{activity.title}</span>
                            <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: '#e8f0fe', color: '#1967d2' }}>
                              {activity.duration} min
                            </span>
                          </div>
                          <p className="text-sm" style={{ color: '#5f6368' }}>{activity.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Ações */}
              <div className="border-t pt-6" style={{ borderColor: '#e0e0e0' }}>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleSaveLesson}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                    style={{ backgroundColor: '#e6f4ea', color: '#188038' }}
                  >
                    <Save className="w-4 h-4" />
                    Salvar Aula
                  </button>
                  
                  <button
                    onClick={handleCopyLesson}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                    style={{ backgroundColor: '#fef7e0', color: '#f9ab00' }}
                  >
                    <Copy className="w-4 h-4" />
                    Copiar Conteúdo
                  </button>
                  
                  <button
                    onClick={handleDownloadLesson}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md"
                    style={{ backgroundColor: '#e8f0fe', color: '#1967d2' }}
                  >
                    <Download className="w-4 h-4" />
                    Exportar JSON
                  </button>
                  
                  <button
                    onClick={handleRegenerate}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition hover:shadow-md ml-auto"
                    style={{ backgroundColor: '#fce8e6', color: '#d93025' }}
                  >
                    <RefreshCw className="w-4 h-4" />
                    Gerar Novamente
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t flex justify-between items-center" style={{ borderColor: '#e0e0e0' }}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#fef7e0' }}>
              <Lightbulb className="w-4 h-4" style={{ color: '#f9ab00' }} />
            </div>
            <span className="text-sm" style={{ color: '#5f6368' }}>
              Dica: Quanto mais detalhes você fornecer, mais personalizada será sua aula!
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            {step === 'result' && (
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg font-medium transition hover:bg-gray-100"
                style={{ color: '#5f6368' }}
              >
                Fechar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}