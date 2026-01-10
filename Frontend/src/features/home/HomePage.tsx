import { useState } from 'react';
import { Brain, BookOpen, Sparkles, GraduationCap, Clock, BarChart3, FileText, Users, CheckCircle, ArrowRight, Menu, X } from 'lucide-react';

interface HomePageProps {
  onLoginClick: () => void;
}

export default function HomePage({ onLoginClick }: HomePageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white shadow-sm z-50 border-b" style={{ borderColor: '#e0e0e0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#1967d2' }}>
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-semibold" style={{ color: '#3c4043' }}>
                EduAI Professor
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#recursos" className="font-medium hover:opacity-75 transition" style={{ color: '#5f6368' }}>Recursos</a>
              <a href="#como-funciona" className="font-medium hover:opacity-75 transition" style={{ color: '#5f6368' }}>Como Funciona</a>
              <a href="#beneficios" className="font-medium hover:opacity-75 transition" style={{ color: '#5f6368' }}>Benefícios</a>
              <button
                onClick={onLoginClick}
                className="px-6 py-2.5 rounded-lg font-medium text-white shadow-md hover:shadow-lg transition-all"
                style={{ backgroundColor: '#1967d2' }}
              >
                Fazer Login
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              style={{ color: '#5f6368' }}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t" style={{ borderColor: '#e0e0e0' }}>
            <div className="px-4 py-4 space-y-3">
              <a href="#recursos" className="block py-2 font-medium" style={{ color: '#5f6368' }}>Recursos</a>
              <a href="#como-funciona" className="block py-2 font-medium" style={{ color: '#5f6368' }}>Como Funciona</a>
              <a href="#beneficios" className="block py-2 font-medium" style={{ color: '#5f6368' }}>Benefícios</a>
              <button
                onClick={onLoginClick}
                className="w-full px-6 py-2.5 rounded-lg font-medium text-white"
                style={{ backgroundColor: '#1967d2' }}
              >
                Fazer Login
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border" style={{ backgroundColor: 'white', borderColor: '#e0e0e0' }}>
              <Sparkles className="w-4 h-4" style={{ color: '#1967d2' }} />
              <span className="text-sm font-medium" style={{ color: '#5f6368' }}>Educação impulsionada por IA</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" style={{ color: '#202124' }}>
              Transforme sua forma de{' '}
              <span style={{ color: '#1967d2' }}>
                ensinar
              </span>
            </h1>
            
            <p className="text-xl mb-8 leading-relaxed" style={{ color: '#5f6368' }}>
              EduAI Professor é a plataforma completa que utiliza inteligência artificial para 
              ajudar professores a criar aulas incríveis, economizar tempo e potencializar 
              o aprendizado dos alunos.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onLoginClick}
                className="px-8 py-4 rounded-lg font-semibold text-lg text-white transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                style={{ backgroundColor: '#1967d2' }}
              >
                Começar Agora
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-white px-8 py-4 rounded-lg font-semibold text-lg border transition-all shadow-sm hover:shadow-md" style={{ borderColor: '#dadce0', color: '#1967d2' }}>
                Ver Demonstração
              </button>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm" style={{ color: '#5f6368' }}>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" style={{ color: '#188038' }} />
                <span className="font-medium">Gratuito para testar</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" style={{ color: '#188038' }} />
                <span className="font-medium">Sem cartão de crédito</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" style={{ color: '#188038' }} />
                <span className="font-medium">Suporte em português</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="recursos" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#202124' }}>
              Recursos que fazem a diferença
            </h2>
            <p className="text-xl max-w-2xl mx-auto" style={{ color: '#5f6368' }}>
              Tudo que você precisa para tornar suas aulas mais eficientes e envolventes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-xl hover:shadow-lg transition-shadow border" style={{ borderColor: '#e0e0e0' }}>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: '#1967d2' }}>
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#202124' }}>Planos de Aula Personalizados</h3>
              <p className="leading-relaxed" style={{ color: '#5f6368' }}>
                Crie planos de aula completos em minutos com base no seu currículo, 
                objetivos pedagógicos e perfil da turma.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-xl hover:shadow-lg transition-shadow border" style={{ borderColor: '#e0e0e0' }}>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: '#d93025' }}>
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#202124' }}>Correção Automática</h3>
              <p className="leading-relaxed" style={{ color: '#5f6368' }}>
                Corrija provas, redações e atividades automaticamente com feedback 
                detalhado para cada aluno.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-xl hover:shadow-lg transition-shadow border" style={{ borderColor: '#e0e0e0' }}>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: '#188038' }}>
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#202124' }}>Análise de Desempenho</h3>
              <p className="leading-relaxed" style={{ color: '#5f6368' }}>
                Acompanhe o progresso individual e coletivo com dashboards intuitivos 
                e relatórios detalhados.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-8 rounded-xl hover:shadow-lg transition-shadow border" style={{ borderColor: '#e0e0e0' }}>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: '#f9ab00' }}>
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#202124' }}>Geração de Atividades</h3>
              <p className="leading-relaxed" style={{ color: '#5f6368' }}>
                Crie exercícios, questionários e avaliações personalizadas 
                adaptadas ao nível de cada turma.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-8 rounded-xl hover:shadow-lg transition-shadow border" style={{ borderColor: '#e0e0e0' }}>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: '#9334e6' }}>
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#202124' }}>Gestão de Turmas</h3>
              <p className="leading-relaxed" style={{ color: '#5f6368' }}>
                Organize suas turmas, acompanhe frequência e gerencie todas as 
                suas atividades em um só lugar.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-8 rounded-xl hover:shadow-lg transition-shadow border" style={{ borderColor: '#e0e0e0' }}>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: '#1967d2' }}>
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#202124' }}>Economia de Tempo</h3>
              <p className="leading-relaxed" style={{ color: '#5f6368' }}>
                Reduza em até 70% o tempo gasto em tarefas administrativas e 
                foque no que realmente importa: ensinar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="como-funciona" className="py-20 px-4" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#202124' }}>
              Como funciona
            </h2>
            <p className="text-xl max-w-2xl mx-auto" style={{ color: '#5f6368' }}>
              Em apenas 3 passos simples, você estará pronto para revolucionar suas aulas
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center bg-white p-8 rounded-xl shadow-sm border" style={{ borderColor: '#e0e0e0' }}>
              <div className="w-16 h-16 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6" style={{ backgroundColor: '#1967d2' }}>
                1
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#202124' }}>Cadastre-se</h3>
              <p style={{ color: '#5f6368' }}>
                Crie sua conta gratuitamente e configure seu perfil de professor em minutos
              </p>
            </div>

            <div className="text-center bg-white p-8 rounded-xl shadow-sm border" style={{ borderColor: '#e0e0e0' }}>
              <div className="w-16 h-16 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6" style={{ backgroundColor: '#d93025' }}>
                2
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#202124' }}>Configure suas Turmas</h3>
              <p style={{ color: '#5f6368' }}>
                Adicione suas turmas, disciplinas e defina os objetivos de aprendizagem
              </p>
            </div>

            <div className="text-center bg-white p-8 rounded-xl shadow-sm border" style={{ borderColor: '#e0e0e0' }}>
              <div className="w-16 h-16 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6" style={{ backgroundColor: '#188038' }}>
                3
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#202124' }}>Comece a Usar</h3>
              <p style={{ color: '#5f6368' }}>
                Explore todos os recursos e veja sua produtividade aumentar imediatamente
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6" style={{ color: '#202124' }}>
                Por que escolher o EduAI Professor?
              </h2>
              <p className="text-xl mb-8" style={{ color: '#5f6368' }}>
                Mais de 10.000 professores já estão transformando suas aulas com nossa plataforma
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#188038' }} />
                  <div>
                    <h4 className="font-semibold mb-1" style={{ color: '#202124' }}>Baseado em Pedagogia</h4>
                    <p style={{ color: '#5f6368' }}>Nossa IA foi treinada com metodologias pedagógicas comprovadas</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#188038' }} />
                  <div>
                    <h4 className="font-semibold mb-1" style={{ color: '#202124' }}>Alinhado à BNCC</h4>
                    <p style={{ color: '#5f6368' }}>Conteúdos e atividades seguem a Base Nacional Comum Curricular</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#188038' }} />
                  <div>
                    <h4 className="font-semibold mb-1" style={{ color: '#202124' }}>Segurança de Dados</h4>
                    <p style={{ color: '#5f6368' }}>Seus dados e dos alunos estão protegidos com criptografia de ponta</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#188038' }} />
                  <div>
                    <h4 className="font-semibold mb-1" style={{ color: '#202124' }}>Suporte Especializado</h4>
                    <p style={{ color: '#5f6368' }}>Equipe dedicada para ajudar você em todas as etapas</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-12 rounded-2xl border" style={{ backgroundColor: '#e8f0fe', borderColor: '#d2e3fc' }}>
              <div className="text-center">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: '#1967d2' }}>
                  <GraduationCap className="w-14 h-14 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-4" style={{ color: '#202124' }}>
                  Pronto para começar?
                </h3>
                <p className="text-lg mb-8" style={{ color: '#5f6368' }}>
                  Junte-se a milhares de professores que já estão economizando tempo 
                  e melhorando seus resultados
                </p>
                <button
                  onClick={onLoginClick}
                  className="px-8 py-4 rounded-lg font-semibold text-lg text-white transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2"
                  style={{ backgroundColor: '#1967d2' }}
                >
                  Acessar Plataforma
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-white py-12 px-4" style={{ backgroundColor: '#202124' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#1967d2' }}>
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-semibold">EduAI Professor</span>
              </div>
              <p className="text-sm" style={{ color: '#9aa0a6' }}>
                Educação impulsionada por inteligência artificial
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm" style={{ color: '#9aa0a6' }}>
                <li><a href="#" className="hover:text-white transition">Recursos</a></li>
                <li><a href="#" className="hover:text-white transition">Preços</a></li>
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2 text-sm" style={{ color: '#9aa0a6' }}>
                <li><a href="#" className="hover:text-white transition">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-white transition">Tutoriais</a></li>
                <li><a href="#" className="hover:text-white transition">Contato</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm" style={{ color: '#9aa0a6' }}>
                <li><a href="#" className="hover:text-white transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition">LGPD</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t pt-8 text-center text-sm" style={{ borderColor: '#3c4043', color: '#9aa0a6' }}>
            <p>© 2024 EduAI Professor. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}