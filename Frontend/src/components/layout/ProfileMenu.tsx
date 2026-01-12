import { useState, useRef, useEffect } from 'react';
import { 
  ChevronDown, 
  User, 
  Settings, 
  LogOut, 
  HelpCircle,
  BookOpen,
  Award
} from 'lucide-react';
import { useAuth } from '../../app/AuthContext';

interface ProfileMenuProps {
  onLogout?: () => void;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
}

export default function ProfileMenu({ 
  onLogout, 
  onProfileClick,
  onSettingsClick 
}: ProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();

  // Fecha o menu ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    if (onLogout) {
      onLogout();
    }
  };

  const handleProfileClick = () => {
    setIsOpen(false);
    if (onProfileClick) {
      onProfileClick();
    }
  };

  const handleSettingsClick = () => {
    setIsOpen(false);
    if (onSettingsClick) {
      onSettingsClick();
    }
  };

const getInitials = () => {
  const name = user?.name?.trim();

  if (name) {
    const parts = name.split(' ').filter(Boolean);

    const first = parts[0]?.[0];
    const second = parts[1]?.[0];

    if (first && second) {
      return `${first}${second}`.toUpperCase();
    }

    if (first) {
      return first.toUpperCase();
    }
  }

  return user?.email?.[0]?.toUpperCase() ?? 'U';
};


  return (
    <div className="relative" ref={menuRef}>
      {/* Profile Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 hover:bg-gray-100 rounded-lg px-3 py-2 transition"
      >
        <div 
          className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-sm"
          style={{ backgroundColor: '#1967d2' }}
        >
          {getInitials()}
        </div>
        <ChevronDown 
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          style={{ color: '#5f6368' }} 
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div 
          className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border overflow-hidden z-50"
          style={{ borderColor: '#e0e0e0' }}
        >
          {/* User Info Section */}
          <div className="p-4 border-b" style={{ borderColor: '#e0e0e0', backgroundColor: '#f8f9fa' }}>
            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                style={{ backgroundColor: '#1967d2' }}
              >
                {getInitials()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate" style={{ color: '#202124' }}>
                  {user?.name || 'Professor'}
                </p>
                <p className="text-sm truncate" style={{ color: '#5f6368' }}>
                  {user?.email || 'email@exemplo.com'}
                </p>
                {user?.school && (
                  <p className="text-xs truncate mt-1" style={{ color: '#5f6368' }}>
                    📚 {user.school}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            <button
              onClick={handleProfileClick}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition text-left"
            >
              <User className="w-5 h-5" style={{ color: '#5f6368' }} />
              <div>
                <p className="font-medium text-sm" style={{ color: '#202124' }}>
                  Meu Perfil
                </p>
                <p className="text-xs" style={{ color: '#5f6368' }}>
                  Visualizar e editar informações
                </p>
              </div>
            </button>

            <button
              onClick={handleSettingsClick}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition text-left"
            >
              <Settings className="w-5 h-5" style={{ color: '#5f6368' }} />
              <div>
                <p className="font-medium text-sm" style={{ color: '#202124' }}>
                  Configurações
                </p>
                <p className="text-xs" style={{ color: '#5f6368' }}>
                  Preferências e privacidade
                </p>
              </div>
            </button>

            <button
              onClick={() => {
                setIsOpen(false);
                // Navegar para página de turmas
              }}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition text-left"
            >
              <BookOpen className="w-5 h-5" style={{ color: '#5f6368' }} />
              <div>
                <p className="font-medium text-sm" style={{ color: '#202124' }}>
                  Minhas Turmas
                </p>
                <p className="text-xs" style={{ color: '#5f6368' }}>
                  Gerenciar turmas e alunos
                </p>
              </div>
            </button>

            <button
              onClick={() => {
                setIsOpen(false);
                // Navegar para página de conquistas
              }}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition text-left"
            >
              <Award className="w-5 h-5" style={{ color: '#5f6368' }} />
              <div>
                <p className="font-medium text-sm" style={{ color: '#202124' }}>
                  Conquistas
                </p>
                <p className="text-xs" style={{ color: '#5f6368' }}>
                  Ver progresso e badges
                </p>
              </div>
            </button>

            <div className="my-2 h-px" style={{ backgroundColor: '#e0e0e0' }}></div>

            <button
              onClick={() => {
                setIsOpen(false);
                // Abrir central de ajuda
              }}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition text-left"
            >
              <HelpCircle className="w-5 h-5" style={{ color: '#5f6368' }} />
              <div>
                <p className="font-medium text-sm" style={{ color: '#202124' }}>
                  Central de Ajuda
                </p>
                <p className="text-xs" style={{ color: '#5f6368' }}>
                  Tutoriais e suporte
                </p>
              </div>
            </button>

            <div className="my-2 h-px" style={{ backgroundColor: '#e0e0e0' }}></div>

            <button
              onClick={handleLogout}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-red-50 transition text-left"
            >
              <LogOut className="w-5 h-5" style={{ color: '#d93025' }} />
              <div>
                <p className="font-medium text-sm" style={{ color: '#d93025' }}>
                  Sair
                </p>
                <p className="text-xs" style={{ color: '#5f6368' }}>
                  Encerrar sessão
                </p>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}