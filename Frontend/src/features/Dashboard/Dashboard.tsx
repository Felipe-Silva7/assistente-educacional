import { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  FileText, 
  BarChart3, 
  TrendingUp,
  Sparkles,
  Plus,
  Search,
  Bell,
  Settings,
  LogOut,
  ChevronDown,
  BookMarked,
  PenTool,
  Target,
  Presentation
} from 'lucide-react';

import Logo from "../../assets/images/3.png";

interface DashboardProps {
  onLogout?: () => void;
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'classes' | 'activities' | 'reports'>('overview');

  // Dados mockados
  const stats = [
    { label: 'Total de Alunos', value: '248', icon: Users, color: '#1967d2', bgColor: '#e8f0fe' },
    { label: 'Turmas Ativas', value: '8', icon: BookOpen, color: '#188038', bgColor: '#e6f4ea' },
    { label: 'Atividades Criadas', value: '124', icon: FileText, color: '#f9ab00', bgColor: '#fef7e0' },
    { label: 'Taxa de Conclusão', value: '87%', icon: TrendingUp, color: '#d93025', bgColor: '#fce8e6' },
  ];

  const recentClasses = [
    { name: '9º Ano A', subject: 'Matemática', students: 32, color: '#1967d2' },
    { name: '8º Ano B', subject: 'Português', students: 28, color: '#188038' },
    { name: '7º Ano C', subject: 'Ciências', students: 30, color: '#f9ab00' },
    { name: '9º Ano B', subject: 'História', students: 29, color: '#d93025' },
  ];

  const recentActivities = [
    { title: 'Prova de Geometria', class: '9º Ano A', dueDate: 'Hoje', status: 'pending', submissions: 12, total: 32 },
    { title: 'Redação sobre Literatura', class: '8º Ano B', dueDate: 'Amanhã', status: 'active', submissions: 28, total: 28 },
    { title: 'Exercícios de Química', class: '7º Ano C', dueDate: '3 dias', status: 'active', submissions: 15, total: 30 },
  ];

  const aiSuggestions = [
    { 
      title: 'Criar slides sobre frações',
      description: 'Apresentação interativa para 9º Ano A',
      icon: Presentation
    },
    { 
      title: 'Criar plano de aula',
      description: 'Baseado no desempenho da turma',
      icon: BookMarked
    },
    { 
      title: 'Gerar exercícios de revisão',
      description: 'Para os tópicos com menor aproveitamento',
      icon: PenTool
    },
    { 
      title: 'Análise de desempenho',
      description: '5 alunos precisam de atenção especial',
      icon: Target
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50" style={{ borderColor: '#e0e0e0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div>
                <img src={Logo} alt="Logo" className="w-8 h-8 "/>
              </div>
              <div>
                <h1 className="text-lg font-semibold" style={{ color: '#202124' }}>SIGA</h1>
                <p className="text-xs" style={{ color: '#5f6368' }}>Dashboard</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#5f6368' }} />
                <input
                  type="text"
                  placeholder="Buscar turmas, alunos ou atividades..."
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition"
                  style={{ borderColor: '#dadce0', color: '#202124' }}
                />
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition relative">
                <Bell className="w-5 h-5" style={{ color: '#5f6368' }} />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: '#d93025' }}></span>
              </button>
              
              <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                <Settings className="w-5 h-5" style={{ color: '#5f6368' }} />
              </button>

              <div className="h-8 w-px" style={{ backgroundColor: '#e0e0e0' }}></div>

              <button className="flex items-center gap-2 hover:bg-gray-100 rounded-lg px-3 py-2 transition">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold" style={{ backgroundColor: '#1967d2' }}>
                  P
                </div>
                <ChevronDown className="w-4 h-4" style={{ color: '#5f6368' }} />
              </button>

              {onLogout && (
                <button 
                  onClick={onLogout}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                  title="Sair"
                >
                  <LogOut className="w-5 h-5" style={{ color: '#5f6368' }} />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2" style={{ color: '#202124' }}>
            Olá, Professor! 👋
          </h2>
          <p className="text-lg" style={{ color: '#5f6368' }}>
            Aqui está um resumo das suas atividades hoje
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition" style={{ borderColor: '#e0e0e0' }}>
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: stat.bgColor }}>
                  <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>
              </div>
              <p className="text-sm mb-1" style={{ color: '#5f6368' }}>{stat.label}</p>
              <p className="text-3xl font-bold" style={{ color: '#202124' }}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* AI Suggestions */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm border" style={{ borderColor: '#e0e0e0' }}>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5" style={{ color: '#1967d2' }} />
                <h3 className="text-lg font-semibold" style={{ color: '#202124' }}>Sugestões IA</h3>
              </div>
              <div className="space-y-4">
                {aiSuggestions.map((suggestion, index) => (
                  <div key={index} className="p-4 rounded-lg hover:shadow-sm transition cursor-pointer" style={{ backgroundColor: '#f8f9fa' }}>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: '#e8f0fe' }}>
                        <suggestion.icon className="w-5 h-5" style={{ color: '#1967d2' }} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm mb-1" style={{ color: '#202124' }}>{suggestion.title}</h4>
                        <p className="text-xs" style={{ color: '#5f6368' }}>{suggestion.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-6 shadow-sm border" style={{ borderColor: '#e0e0e0' }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold" style={{ color: '#202124' }}>Atividades Recentes</h3>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition hover:shadow-md" style={{ backgroundColor: '#1967d2' }}>
                  <Plus className="w-4 h-4" />
                  Nova Atividade
                </button>
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="p-4 rounded-lg border hover:shadow-sm transition" style={{ borderColor: '#e0e0e0' }}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1" style={{ color: '#202124' }}>{activity.title}</h4>
                        <p className="text-sm" style={{ color: '#5f6368' }}>{activity.class}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ 
                        backgroundColor: activity.status === 'pending' ? '#fef7e0' : '#e6f4ea',
                        color: activity.status === 'pending' ? '#f9ab00' : '#188038'
                      }}>
                        Entrega: {activity.dueDate}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all" 
                          style={{ 
                            width: `${(activity.submissions / activity.total) * 100}%`,
                            backgroundColor: '#1967d2'
                          }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium whitespace-nowrap" style={{ color: '#5f6368' }}>
                        {activity.submissions}/{activity.total}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Classes Grid */}
        <div className="bg-white rounded-xl p-6 shadow-sm border" style={{ borderColor: '#e0e0e0' }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold" style={{ color: '#202124' }}>Minhas Turmas</h3>
            <button className="text-sm font-medium hover:opacity-75 transition" style={{ color: '#1967d2' }}>
              Ver todas
            </button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentClasses.map((classItem, index) => (
              <div 
                key={index} 
                className="p-5 rounded-xl cursor-pointer hover:shadow-md transition border-2"
                style={{ borderColor: classItem.color, backgroundColor: `${classItem.color}10` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: classItem.color }}>
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-white" style={{ color: classItem.color }}>
                    {classItem.students} alunos
                  </span>
                </div>
                <h4 className="font-bold text-lg mb-1" style={{ color: '#202124' }}>{classItem.name}</h4>
                <p className="text-sm" style={{ color: '#5f6368' }}>{classItem.subject}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid md:grid-cols-4 gap-4">
          <button className="p-6 bg-white rounded-xl border-2 border-dashed hover:shadow-md transition text-left" style={{ borderColor: '#dadce0' }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: '#f3e8ff' }}>
              <Presentation className="w-6 h-6" style={{ color: '#9334e6' }} />
            </div>
            <h4 className="font-semibold mb-1" style={{ color: '#202124' }}>Criar Slides com IA</h4>
            <p className="text-sm" style={{ color: '#5f6368' }}>Apresentações profissionais em minutos</p>
          </button>

          <button className="p-6 bg-white rounded-xl border-2 border-dashed hover:shadow-md transition text-left" style={{ borderColor: '#dadce0' }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: '#e8f0fe' }}>
              <Plus className="w-6 h-6" style={{ color: '#1967d2' }} />
            </div>
            <h4 className="font-semibold mb-1" style={{ color: '#202124' }}>Criar Plano de Aula</h4>
            <p className="text-sm" style={{ color: '#5f6368' }}>Use IA para gerar planos personalizados</p>
          </button>

          <button className="p-6 bg-white rounded-xl border-2 border-dashed hover:shadow-md transition text-left" style={{ borderColor: '#dadce0' }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: '#e6f4ea' }}>
              <FileText className="w-6 h-6" style={{ color: '#188038' }} />
            </div>
            <h4 className="font-semibold mb-1" style={{ color: '#202124' }}>Corrigir Atividades</h4>
            <p className="text-sm" style={{ color: '#5f6368' }}>Correção automática com feedback</p>
          </button>

          <button className="p-6 bg-white rounded-xl border-2 border-dashed hover:shadow-md transition text-left" style={{ borderColor: '#dadce0' }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: '#fef7e0' }}>
              <BarChart3 className="w-6 h-6" style={{ color: '#f9ab00' }} />
            </div>
            <h4 className="font-semibold mb-1" style={{ color: '#202124' }}>Ver Relatórios</h4>
            <p className="text-sm" style={{ color: '#5f6368' }}>Análise detalhada de desempenho</p>
          </button>
        </div>
      </main>
    </div>
  );
}