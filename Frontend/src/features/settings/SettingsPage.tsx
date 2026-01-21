import { useState } from "react";
import {
  ArrowLeft,
  Bell,
  Lock,
  Moon,
  Sun,
  Monitor,
  Mail,
  Smartphone,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import { useAuth } from "../../app/AuthContext";
import { useTheme } from "../../app/ThemeContext";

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

  const { theme, setTheme } = useTheme();
  const [language, setLanguage] = useState("pt-BR");

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleSaveNotifications = () => {
    console.log("Salvando configurações de notificações:", notifications);
    alert("Configurações de notificações salvas!");
  };

  const handleChangePassword = () => {
    // Navegar para página de trocar senha
    alert("Funcionalidade de trocar senha em desenvolvimento");
  };

  const handleDeleteAccount = () => {
    // Implementar lógica de deletar conta
    alert("Funcionalidade de deletar conta em desenvolvimento");
    setShowDeleteModal(false);
  };

  return (
    <div className="min-h-screen bg-(--bg-secondary)">
      {/* Header */}
      <header className="bg-(--header-bg) shadow-sm border-b border-(--border-color) sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-4">
            {onBackClick && (
              <button
                onClick={onBackClick}
                className="flex items-center gap-2 px-3 py-2 hover:bg-(--bg-accent) rounded-lg transition font-medium text-(--text-tertiary)"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Voltar</span>
              </button>
            )}
            <h1 className="text-xl font-semibold text-(--text-primary)">
              Configurações
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Notificações */}
          <div className="bg-(--card-bg) rounded-xl shadow-sm border border-(--border-color) p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-(--bg-accent)">
                <Bell className="w-5 h-5 text-(--primary-color)" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-(--text-primary)">
                  Notificações
                </h3>
                <p className="text-sm text-(--text-tertiary)">
                  Configure como deseja receber notificações
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-(--border-color)">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-(--text-tertiary)" />
                  <div>
                    <p className="font-medium text-(--text-primary)">
                      Notificações por Email
                    </p>
                    <p className="text-sm text-(--text-tertiary)">
                      Receber notificações no email
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.email}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        email: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-(--border-color)">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-(--text-tertiary)" />
                  <div>
                    <p className="font-medium text-(--text-primary)">
                      Notificações Push
                    </p>
                    <p className="text-sm text-(--text-tertiary)">
                      Receber notificações no navegador
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.push}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        push: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-(--border-color)">
                <div>
                  <p className="font-medium text-(--text-primary)">
                    Nova Atividade Atribuída
                  </p>
                  <p className="text-sm text-(--text-tertiary)">
                    Quando uma nova atividade for criada
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.newActivity}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        newActivity: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-(--border-color)">
                <div>
                  <p className="font-medium text-(--text-primary)">
                    Envio de Aluno
                  </p>
                  <p className="text-sm text-(--text-tertiary)">
                    Quando um aluno enviar uma atividade
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.studentSubmission}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        studentSubmission: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-(--text-primary)">
                    Relatório Semanal
                  </p>
                  <p className="text-sm text-(--text-tertiary)">
                    Resumo semanal de atividades
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.weeklyReport}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        weeklyReport: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={handleSaveNotifications}
                className="px-6 py-2.5 rounded-lg font-medium text-white transition shadow-sm hover:shadow-md"
                style={{ backgroundColor: "#1967d2" }}
              >
                Salvar Notificações
              </button>
            </div>
          </div>

          {/* Aparência */}
          <div className="bg-(--card-bg) rounded-xl shadow-sm border border-(--border-color) p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-(--bg-accent)">
                <Monitor className="w-5 h-5 text-(--purple-color)" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-(--text-primary)">
                  Aparência
                </h3>
                <p className="text-sm text-(--text-tertiary)">
                  Personalize a aparência da plataforma
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-3 text-(--text-primary)">
                  Tema
                </label>
                <div className="grid grid-cols-3 gap-4">
                  <button
                    onClick={() => setTheme("light")}
                    className={`p-4 border-2 rounded-lg transition ${
                      theme === "light"
                        ? "border-(--primary-color) bg-(--bg-accent)"
                        : "border-(--border-color) hover:border-(--text-tertiary)"
                    }`}
                  >
                    <Sun
                      className={`w-6 h-6 mx-auto mb-2 ${theme === "light" ? "text-(--primary-color)" : "text-(--text-tertiary)"}`}
                    />
                    <p
                      className={`text-sm font-medium ${theme === "light" ? "text-(--primary-color)" : "text-(--text-tertiary)"}`}
                    >
                      Claro
                    </p>
                  </button>

                  <button
                    onClick={() => setTheme("dark")}
                    className={`p-4 border-2 rounded-lg transition ${
                      theme === "dark"
                        ? "border-(--primary-color) bg-(--bg-accent)"
                        : "border-(--border-color) hover:border-(--text-tertiary)"
                    }`}
                  >
                    <Moon
                      className={`w-6 h-6 mx-auto mb-2 ${theme === "dark" ? "text-(--primary-color)" : "text-(--text-tertiary)"}`}
                    />
                    <p
                      className={`text-sm font-medium ${theme === "dark" ? "text-(--primary-color)" : "text-(--text-tertiary)"}`}
                    >
                      Escuro
                    </p>
                  </button>

                  <button
                    onClick={() => setTheme("system")}
                    className={`p-4 border-2 rounded-lg transition ${
                      theme === "system"
                        ? "border-(--primary-color) bg-(--bg-accent)"
                        : "border-(--border-color) hover:border-(--text-tertiary)"
                    }`}
                  >
                    <Monitor
                      className={`w-6 h-6 mx-auto mb-2 ${theme === "system" ? "text-(--primary-color)" : "text-(--text-tertiary)"}`}
                    />
                    <p
                      className={`text-sm font-medium ${theme === "system" ? "text-(--primary-color)" : "text-(--text-tertiary)"}`}
                    >
                      Sistema
                    </p>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3 text-(--text-primary)">
                  Idioma
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-4 py-3 border border-(--border-color) rounded-lg focus:outline-none focus:ring-2 bg-(--input-bg) text-(--text-primary) transition"
                >
                  <option value="pt-BR">Português (Brasil)</option>
                  <option value="en-US">English (US)</option>
                  <option value="es-ES">Español</option>
                </select>
              </div>
            </div>
          </div>

          {/* Segurança */}
          <div className="bg-(--card-bg) rounded-xl shadow-sm border border-(--border-color) p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-(--bg-accent)">
                <Lock className="w-5 h-5 text-(--warning-color)" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-(--text-primary)">
                  Segurança
                </h3>
                <p className="text-sm text-(--text-tertiary)">
                  Gerencie a segurança da sua conta
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleChangePassword}
                className="w-full flex items-center justify-between p-4 border border-(--border-color) rounded-lg hover:bg-(--bg-accent) transition text-left"
              >
                <div>
                  <p className="font-medium text-(--text-primary)">
                    Alterar Senha
                  </p>
                  <p className="text-sm text-(--text-tertiary)">
                    Última alteração há 3 meses
                  </p>
                </div>
                <ArrowLeft className="w-5 h-5 rotate-180 text-(--text-tertiary)" />
              </button>

              <div className="p-4 border border-(--border-color) rounded-lg bg-(--bg-secondary)">
                <p className="text-sm mb-2 text-(--text-primary)">
                  <strong>Email de recuperação:</strong> {user?.email}
                </p>
                <p className="text-sm text-(--text-tertiary)">
                  Use este email para recuperar sua senha
                </p>
              </div>
            </div>
          </div>

          {/* Zona de Perigo */}
          <div className="bg-(--card-bg) rounded-xl shadow-sm border border-(--danger-color) p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-(--bg-accent)">
                <AlertTriangle className="w-5 h-5 text-(--danger-color)" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-(--danger-color)">
                  Zona de Perigo
                </h3>
                <p className="text-sm text-(--text-tertiary)">
                  Ações irreversíveis
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowDeleteModal(true)}
              className="flex items-center gap-3 px-6 py-3 border-2 border-(--danger-color) text-(--danger-color) rounded-lg font-medium transition hover:bg-(--bg-accent)"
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
          <div className="bg-(--card-bg) border border-(--border-color) rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-(--bg-accent)">
                <AlertTriangle className="w-6 h-6 text-(--danger-color)" />
              </div>
              <h3 className="text-xl font-bold text-(--text-primary)">
                Deletar Conta
              </h3>
            </div>

            <p className="mb-6 text-(--text-tertiary)">
              Tem certeza que deseja deletar sua conta? Esta ação é{" "}
              <strong>irreversível</strong> e todos os seus dados serão
              permanentemente apagados.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2.5 border border-(--border-color) text-(--text-tertiary) rounded-lg font-medium hover:bg-(--bg-accent) transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteAccount}
                className="flex-1 px-4 py-2.5 bg-(--danger-color) text-white rounded-lg font-medium transition"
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
