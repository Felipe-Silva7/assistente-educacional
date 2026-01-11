import { useState } from 'react';
import { Eye, EyeOff, Lock, Mail, ArrowLeft } from 'lucide-react';
import Logo from "../../assets/images/3.png";

interface FormErrors {
  email?: string;
  password?: string;
}

interface LoginPageProps {
  onBackClick?: () => void;
  onLoginSuccess?: () => void;
  onRegisterClick?: () => void;
}

export default function LoginPage({ onBackClick, onLoginSuccess, onRegisterClick }: LoginPageProps) {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!email) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email inválido';
    }
    
    if (!password) {
      newErrors.password = 'Senha é obrigatória';
    } else if (password.length < 6) {
      newErrors.password = 'Senha deve ter no mínimo 6 caracteres';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    
    if (validateForm()) {
      console.log('Login:', { email, password, rememberMe });
      
      // Simula autenticação (substituir por chamada à API)
      if (onLoginSuccess) {
        onLoginSuccess();
      } else {
        alert('Login realizado com sucesso!');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Back Button */}
      {onBackClick && (
        <button
          onClick={onBackClick}
          className="fixed top-6 left-6 flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors font-medium"
          style={{ color: '#5f6368' }}
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>
      )}

      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg p-8 border" style={{ borderColor: '#e0e0e0' }}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: '#e8f0fe' }}>
              <div>
                <img src={Logo} alt="Logo" className="w-8 h-8 "/>
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#202124' }}>Bem-vindo </h1>
            <p className="text-base" style={{ color: '#5f6368' }}>Entre na sua conta para continuar</p>
          </div>

          {/* Form */}
          <div className="space-y-5">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5" style={{ color: '#5f6368' }} />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`block w-full pl-10 pr-3 py-3 border ${
                    errors.email ? 'border-red-500' : ''
                  } rounded-lg focus:outline-none focus:ring-2 transition`}
                  style={{ 
                    borderColor: errors.email ? '#d93025' : '#dadce0',
                    color: '#202124'
                  }}
                  placeholder="seu@email.com"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm" style={{ color: '#d93025' }}>{errors.email}</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2" style={{ color: '#202124' }}>
                Senha
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5" style={{ color: '#5f6368' }} />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`block w-full pl-10 pr-12 py-3 border rounded-lg focus:outline-none focus:ring-2 transition`}
                  style={{ 
                    borderColor: errors.password ? '#d93025' : '#dadce0',
                    color: '#202124'
                  }}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 hover:opacity-75 transition" style={{ color: '#5f6368' }} />
                  ) : (
                    <Eye className="h-5 w-5 hover:opacity-75 transition" style={{ color: '#5f6368' }} />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm" style={{ color: '#d93025' }}>{errors.password}</p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 border-gray-300 rounded"
                  style={{ accentColor: '#1967d2' }}
                />
                <span className="ml-2 text-sm" style={{ color: '#5f6368' }}>Manter conectado</span>
              </label>
              <a href="#" className="text-sm font-medium hover:opacity-75 transition" style={{ color: '#1967d2' }}>
                Esqueceu a senha?
              </a>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full text-white py-3 px-4 rounded-lg font-semibold hover:shadow-lg focus:outline-none focus:ring-2 transition-all shadow-md"
              style={{ backgroundColor: '#1967d2' }}
            >
              Entrar
            </button>
          </div>

          {/* Sign Up Link */}
          <p className="mt-6 text-center text-sm" style={{ color: '#5f6368' }}>
            Não tem uma conta?{' '}
            <button
              type="button"
              onClick={onRegisterClick}
              className="font-medium hover:opacity-75 transition cursor-pointer bg-transparent p-0 border-0"
              style={{ color: '#1967d2' }}
            >
              Cadastre-se
            </button>


          </p>
        </div>

      </div>
    </div>
  );
}