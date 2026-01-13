import { useState } from 'react';
import { 
  ArrowLeft, 
  Bell,
  Lock,
  Globe,
  Moon,
  Sun,
  Monitor,
  Shield,
  Eye,
  Mail,
  Smartphone,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../../app/AuthContext';

interface SettingsPageProps {
  onBackClick?: () => void;
}

export default function SettingsPage({ onBackClick }: SettingsPageProps) {
  const { user } = useAuth();
  
  // Estados de configurações
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    newActivity: true,
    studentSubmission: true,
    weeklyReport: false,
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    showEmail: false,
    allowMessages: true,
  });

  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('light');
  const [language, setLanguage] = useState('pt-BR');

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleSaveNotifications = () => {
    console.log('Salvando configurações de notificações:', notifications);
    alert('Configurações de notificações salvas!');
  };

  const handleSavePrivacy = () => {
    console.log('Salvando configurações de privacidade:', privacy);
    alert('Configurações de privacidade salvas!');
  };

  const handleChangePassword = () => {
    // Navegar para página de trocar senha
    alert('Funcionalidade de trocar senha em desenvolvimento');
  };

  const handleDeleteAccount = () => {
    // Implementar lógica de deletar conta
    alert('Funcionalidade de deletar conta em desenvolvimento');
    setShowDeleteModal(false);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50" style={{ borderColor: '#e0e0e0' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-4">
            {onBackClick && (
              <button
                onClick={onBackClick}
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg transition font-medium"
                style={{ color: '#5f6368' }}
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Voltar</span>
              </button>
            )}
            <h1 className="text-xl font-semibold" style={{ color: '#202124' }}>
              Configurações
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          
          {/* Notificações */}
          <div className="bg-white rounded-xl shadow-sm border p-6" style={{ borderColor: '#e0e0e0' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#e8f0fe' }}>
                <Bell className="w-5 h-5" style={{ color: '#1967d2' }} />
              </div>
              <div>
                <h3 className="text-lg font-semibold" style={{ color: '#202124' }}>
                  Notificações
                </h3>
                <p className="text-sm" style={{ color: '#5f6368' }}>
                  Configure como deseja receber notificações
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b" style={{ borderColor: '#e0e0e0' }}>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5" style={{ color: '#5f6368' }} />
                  <div>
                    <p className="font-medium" style={{ color: '#202124' }}>Notificações por Email</p>
                    <p className="text-sm" style={{ color: '#5f6368' }}>Receber notificações no email</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.email}
                    onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3 border-b" style={{ borderColor: '#e0e0e0' }}>
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5" style={{ color: '#5f6368' }} />
                  <div>
                    <p className="font-medium" style={{ color: '#202124' }}>Notificações Push</p>
                    <p className="text-sm" style={{ color: '#5f6368' }}>Receber notificações no navegador</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.push}
                    onChange={(e) => setNotifications({ ...notifications, push: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3 border-b" style={{ borderColor: '#e0e0e0' }}>
                <div>
                  <p className="font-medium" style={{ color: '#202124' }}>Nova Atividade Atribuída</p>
                  <p className="text-sm" style={{ color: '#5f6368' }}>Quando uma nova atividade for criada</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.newActivity}
                    onChange={(e) => setNotifications({ ...notifications, newActivity: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3 border-b" style={{ borderColor: '#e0e0e0' }}>
                <div>
                  <p className="font-medium" style={{ color: '#202124' }}>Envio de Aluno</p>
                  <p className="text-sm" style={{ color: '#5f6368' }}>Quando um aluno enviar uma atividade</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.studentSubmission}
                    onChange={(e) => setNotifications({ ...notifications, studentSubmission: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium" style={{ color: '#202124' }}>Relatório Semanal</p>
                  <p className="text-sm" style={{ color: '#5f6368' }}>Resumo semanal de atividades</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.weeklyReport}
                    onChange={(e) => setNotifications({ ...notifications, weeklyReport: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={handleSaveNotifications}
                className="px-6 py-2.5 rounded-lg font-medium text-white transition shadow-sm hover:shadow-md"
                style={{ backgroundColor: '#1967d2' }}
              >
                Salvar Notificações
              </button>
            </div>
          </div>

          {/* Aparência */}
          <div className="bg-white rounded-xl shadow-sm border p-6" style={{ borderColor: '#e0e0e0' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#f3e8ff' }}>
                <Monitor className="w-5 h-5" style={{ color: '#9334e6' }} />
              </div>
              <div>
                <h3 className="text-lg font-semibold" style={{ color: '#202124' }}>
                  Aparência
                </h3>
                <p className="text-sm" style={{ color: '#5f6368' }}>
                  Personalize a aparência da plataforma
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-3" style={{ color: '#202124' }}>
                  Tema
                </label>
                <div className="grid grid-cols-3 gap-4">
                  <button
                    onClick={() => setTheme('light')}
                    className={`p-4 border-2 rounded-lg transition ${
                      theme === 'light' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Sun className="w-6 h-6 mx-auto mb-2" style={{ color: theme === 'light' ? '#1967d2' : '#5f6368' }} />
                    <p className="text-sm font-medium" style={{ color: theme === 'light' ? '#1967d2' : '#5f6368' }}>
                      Claro
                    </p>
                  </button>

                  <button
                    onClick={() => setTheme('dark')}
                    className={`p-4 border-2 rounded-lg transition ${
                      theme === 'dark' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Moon className="w-6 h-6 mx-auto mb-2" style={{ color: theme === 'dark' ? '#1967d2' : '#5f6368' }} />
                    <p className="text-sm font-medium" style={{ color: theme === 'dark' ? '#1967d2' : '#5f6368' }}>
                      Escuro
                    </p>
                  </button>

                  <button
                    onClick={() => setTheme('system')}
                    className={`p-4 border-2 rounded-lg transition ${
                      theme === 'system' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Monitor className="w-6 h-6 mx-auto mb-2" style={{ color: theme === 'system' ? '#1967d2' : '#5f6368' }} />
                    <p className="text-sm font-medium" style={{ color: theme === 'system' ? '#1967d2' : '#5f6368' }}>
                      Sistema
                    </p>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3" style={{ color: '#202124' }}>
                  Idioma
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                  style={{ borderColor: '#dadce0', color: '#202124' }}
                >
                  <option value="pt-BR">Português (Brasil)</option>
                  <option value="en-US">English (US)</option>
                  <option value="es-ES">Español</option>
                </select>
              </div>
            </div>
          </div>

          {/* Privacidade */}
          <div className="bg-white rounded-xl shadow-sm border p-6" style={{ borderColor: '#e0e0e0' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#e6f4ea' }}>
                <Shield className="w-5 h-5" style={{ color: '#188038' }} />
              </div>
              <div>
                <h3 className="text-lg font-semibold" style={{ color: '#202124' }}>
                  Privacidade
                </h3>
                <p className="text-sm" style={{ color: '#5f6368' }}>
                  Controle suas informações e privacidade
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b" style={{ borderColor: '#e0e0e0' }}>
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5" style={{ color: '#5f6368' }} />
                  <div>
                    <p className="font-medium" style={{ color: '#202124' }}>Perfil Visível</p>
                    <p className="text-sm" style={{ color: '#5f6368' }}>Outros professores podem ver seu perfil</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacy.profileVisible}
                    onChange={(e) => setPrivacy({ ...privacy, profileVisible: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3 border-b" style={{ borderColor: '#e0e0e0' }}>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5" style={{ color: '#5f6368' }} />
                  <div>
                    <p className="font-medium" style={{ color: '#202124' }}>Mostrar Email</p>
                    <p className="text-sm" style={{ color: '#5f6368' }}>Seu email será visível no perfil</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacy.showEmail}
                    onChange={(e) => setPrivacy({ ...privacy, showEmail: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium" style={{ color: '#202124' }}>Permitir Mensagens</p>
                  <p className="text-sm" style={{ color: '#5f6368' }}>Outros professores podem te enviar mensagens</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacy.allowMessages}
                    onChange={(e) => setPrivacy({ ...privacy, allowMessages: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={handleSavePrivacy}
                className="px-6 py-2.5 rounded-lg font-medium text-white transition shadow-sm hover:shadow-md"
                style={{ backgroundColor: '#1967d2' }}
              >
                Salvar Privacidade
              </button>
            </div>
          </div>

          {/* Segurança */}
          <div className="bg-white rounded-xl shadow-sm border p-6" style={{ borderColor: '#e0e0e0' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#fef7e0' }}>
                <Lock className="w-5 h-5" style={{ color: '#f9ab00' }} />
              </div>
              <div>
                <h3 className="text-lg font-semibold" style={{ color: '#202124' }}>
                  Segurança
                </h3>
                <p className="text-sm" style={{ color: '#5f6368' }}>
                  Gerencie a segurança da sua conta
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleChangePassword}
                className="w-full flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition text-left"
                style={{ borderColor: '#e0e0e0' }}
              >
                <div>
                  <p className="font-medium" style={{ color: '#202124' }}>Alterar Senha</p>
                  <p className="text-sm" style={{ color: '#5f6368' }}>Última alteração há 3 meses</p>
                </div>
                <ArrowLeft className="w-5 h-5 rotate-180" style={{ color: '#5f6368' }} />
              </button>

              <div className="p-4 border rounded-lg" style={{ borderColor: '#e0e0e0', backgroundColor: '#f8f9fa' }}>
                <p className="text-sm mb-2" style={{ color: '#202124' }}>
                  <strong>Email de recuperação:</strong> {user?.email}
                </p>
                <p className="text-sm" style={{ color: '#5f6368' }}>
                  Use este email para recuperar sua senha
                </p>
              </div>
            </div>
          </div>

          {/* Zona de Perigo */}
          <div className="bg-white rounded-xl shadow-sm border p-6" style={{ borderColor: '#d93025' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#fce8e6' }}>
                <AlertTriangle className="w-5 h-5" style={{ color: '#d93025' }} />
              </div>
              <div>
                <h3 className="text-lg font-semibold" style={{ color: '#d93025' }}>
                  Zona de Perigo
                </h3>
                <p className="text-sm" style={{ color: '#5f6368' }}>
                  Ações irreversíveis
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowDeleteModal(true)}
              className="flex items-center gap-3 px-6 py-3 border-2 rounded-lg font-medium transition hover:bg-red-50"
              style={{ borderColor: '#d93025', color: '#d93025' }}
            >
              <Trash2 className="w-5 h-5" />
              Deletar Conta
            </button>
          </div>
        </div>
      </main>

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#fce8e6' }}>
                <AlertTriangle className="w-6 h-6" style={{ color: '#d93025' }} />
              </div>
              <h3 className="text-xl font-bold" style={{ color: '#202124' }}>
                Deletar Conta
              </h3>
            </div>

            <p className="mb-6" style={{ color: '#5f6368' }}>
              Tem certeza que deseja deletar sua conta? Esta ação é <strong>irreversível</strong> e todos os seus dados serão permanentemente apagados.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2.5 border rounded-lg font-medium hover:bg-gray-50 transition"
                style={{ borderColor: '#dadce0', color: '#5f6368' }}
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteAccount}
                className="flex-1 px-4 py-2.5 rounded-lg font-medium text-white transition"
                style={{ backgroundColor: '#d93025' }}
              >
                Sim, Deletar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}