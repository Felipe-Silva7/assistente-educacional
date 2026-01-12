import { useState } from 'react';
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Building, 
  Phone,
  MapPin,
  Calendar,
  Edit2,
  Save,
  X,
  Camera
} from 'lucide-react';
import { useAuth } from '../../app/AuthContext';

interface ProfilePageProps {
  onBackClick?: () => void;
}

export default function ProfilePage({ onBackClick }: ProfilePageProps) {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    school: user?.school || '',
    phone: '',
    city: '',
    bio: ''
  });

  const handleSave = () => {
    // Aqui você salvaria os dados na API
    console.log('Salvando dados:', formData);
    setIsEditing(false);
    // TODO: Atualizar contexto com novos dados
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      school: user?.school || '',
      phone: '',
      city: '',
      bio: ''
    });
    setIsEditing(false);
  };

const getInitials = () => {
  const name = user?.name?.trim();

  if (name) {
    const names = name.split(' ').filter(Boolean);

    const first = names[0]?.[0];
    const second = names[1]?.[0];

    if (first && second) {
      return `${first}${second}`.toUpperCase();
    }

    if (first) {
      return first.toUpperCase();
    }
  }

  const emailInitial = user?.email?.[0];
  return emailInitial ? emailInitial.toUpperCase() : 'U';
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
              Meu Perfil
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border p-6 text-center" style={{ borderColor: '#e0e0e0' }}>
              <div className="relative inline-block mb-4">
                <div 
                  className="w-32 h-32 rounded-full flex items-center justify-center text-white font-bold text-4xl mx-auto"
                  style={{ backgroundColor: '#1967d2' }}
                >
                  {getInitials()}
                </div>
                <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:opacity-90 transition" style={{ backgroundColor: '#1967d2' }}>
                  <Camera className="w-5 h-5 text-white" />
                </button>
              </div>

              <h2 className="text-2xl font-bold mb-1" style={{ color: '#202124' }}>
                {user?.name || 'Professor'}
              </h2>
              <p className="text-sm mb-4" style={{ color: '#5f6368' }}>
                {user?.email}
              </p>

              {user?.school && (
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Building className="w-4 h-4" style={{ color: '#5f6368' }} />
                  <p className="text-sm" style={{ color: '#5f6368' }}>
                    {user.school}
                  </p>
                </div>
              )}

              <div className="mt-6 pt-6 border-t" style={{ borderColor: '#e0e0e0' }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm" style={{ color: '#5f6368' }}>Turmas Ativas</span>
                  <span className="font-semibold" style={{ color: '#202124' }}>8</span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm" style={{ color: '#5f6368' }}>Total de Alunos</span>
                  <span className="font-semibold" style={{ color: '#202124' }}>248</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: '#5f6368' }}>Atividades Criadas</span>
                  <span className="font-semibold" style={{ color: '#202124' }}>124</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Profile Info */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border p-6" style={{ borderColor: '#e0e0e0' }}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold" style={{ color: '#202124' }}>
                  Informações Pessoais
                </h3>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition border"
                    style={{ borderColor: '#dadce0', color: '#1967d2' }}
                  >
                    <Edit2 className="w-4 h-4" />
                    Editar
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition border"
                      style={{ borderColor: '#dadce0', color: '#5f6368' }}
                    >
                      <X className="w-4 h-4" />
                      Cancelar
                    </button>
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-white transition shadow-sm"
                      style={{ backgroundColor: '#1967d2' }}
                    >
                      <Save className="w-4 h-4" />
                      Salvar
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-5">
                {/* Nome */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    <User className="w-4 h-4" />
                    Nome Completo
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                      style={{ borderColor: '#dadce0', color: '#202124' }}
                    />
                  ) : (
                    <p className="px-4 py-3 rounded-lg" style={{ backgroundColor: '#f8f9fa', color: '#202124' }}>
                      {formData.name || 'Não informado'}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    <Mail className="w-4 h-4" />
                    Email
                  </label>
                  <p className="px-4 py-3 rounded-lg" style={{ backgroundColor: '#f8f9fa', color: '#5f6368' }}>
                    {formData.email}
                    <span className="ml-2 text-xs">(não editável)</span>
                  </p>
                </div>

                {/* Escola */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    <Building className="w-4 h-4" />
                    Instituição de Ensino
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.school}
                      onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                      style={{ borderColor: '#dadce0', color: '#202124' }}
                    />
                  ) : (
                    <p className="px-4 py-3 rounded-lg" style={{ backgroundColor: '#f8f9fa', color: '#202124' }}>
                      {formData.school || 'Não informado'}
                    </p>
                  )}
                </div>

                {/* Telefone */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    <Phone className="w-4 h-4" />
                    Telefone
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(00) 00000-0000"
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                      style={{ borderColor: '#dadce0', color: '#202124' }}
                    />
                  ) : (
                    <p className="px-4 py-3 rounded-lg" style={{ backgroundColor: '#f8f9fa', color: '#202124' }}>
                      {formData.phone || 'Não informado'}
                    </p>
                  )}
                </div>

                {/* Cidade */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    <MapPin className="w-4 h-4" />
                    Cidade
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Fortaleza, CE"
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition"
                      style={{ borderColor: '#dadce0', color: '#202124' }}
                    />
                  ) : (
                    <p className="px-4 py-3 rounded-lg" style={{ backgroundColor: '#f8f9fa', color: '#202124' }}>
                      {formData.city || 'Não informado'}
                    </p>
                  )}
                </div>

                {/* Bio */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2" style={{ color: '#202124' }}>
                    Sobre mim
                  </label>
                  {isEditing ? (
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      placeholder="Conte um pouco sobre você e sua experiência como educador..."
                      rows={4}
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition resize-none"
                      style={{ borderColor: '#dadce0', color: '#202124' }}
                    />
                  ) : (
                    <p className="px-4 py-3 rounded-lg" style={{ backgroundColor: '#f8f9fa', color: '#202124' }}>
                      {formData.bio || 'Não informado'}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t" style={{ borderColor: '#e0e0e0' }}>
                <div className="flex items-center gap-2 text-sm" style={{ color: '#5f6368' }}>
                  <Calendar className="w-4 h-4" />
                  <span>Membro desde {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}