import { useState } from "react";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowLeft,
  User,
  Building,
} from "lucide-react";
import { useAuth } from "../../app/AuthContext";

interface FormErrors {
  name?: string;
  email?: string;
  school?: string;
  password?: string;
  confirmPassword?: string;
}

interface RegisterPageProps {
  onBackClick?: () => void;
  onRegisterSuccess?: () => void;
  onLoginClick?: () => void;
}

export default function RegisterPage({
  onBackClick,
  onRegisterSuccess,
  onLoginClick,
}: RegisterPageProps) {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [school, setSchool] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [acceptTerms, setAcceptTerms] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { register } = useAuth();

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!name || name.trim().length < 3) {
      newErrors.name = "Nome completo é obrigatório (mínimo 3 caracteres)";
    }

    if (!email) {
      newErrors.email = "Email é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email inválido";
    }

    if (!school || school.trim().length < 3) {
      newErrors.school = "Nome da escola é obrigatório";
    }

    if (!password) {
      newErrors.password = "Senha é obrigatória";
    } else if (password.length < 8) {
      newErrors.password = "Senha deve ter no mínimo 8 caracteres";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      newErrors.password = "Senha deve conter letras maiúsculas, minúsculas e números";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Confirmação de senha é obrigatória";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "As senhas não coincidem";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (!acceptTerms) {
      alert("Você precisa aceitar os termos de uso e política de privacidade");
      return;
    }

    if (validateForm()) {
      setIsLoading(true);
      try {
        const success = await register(name, email, school, password);

        if (success) {
          alert("Conta criada com sucesso!");
          if (onRegisterSuccess) onRegisterSuccess();
        } else {
          alert("Conta criada, mas houve um erro no login automático. Tente fazer login manualmente.");
          if (onLoginClick) onLoginClick();
        }
      } catch (error) {
        let errorMessage = "Não foi possível criar a conta. Verifique seus dados.";
        if (error instanceof Error) {
            errorMessage += ` Detalhe: ${error.message}`;
        }
        setErrors({ email: errorMessage });
        alert(errorMessage);
      } finally {
        setIsLoading(false);
      }
    } else {
      setErrors(errors);
    }
  };

  const handleBackClick = () => {
    if (onLoginClick) {
      onLoginClick();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <button
        onClick={handleBackClick}
        className="fixed top-4 left-4 flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-[#5f6368] transition-all duration-200 hover:text-[#202124] hover:bg-[#f1f3f4] z-10"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Voltar</span>
      </button>

      <div className="w-full max-w-md lg:max-w-5xl">
        <div className="bg-white rounded-2xl shadow-lg border lg:flex lg:overflow-hidden" style={{ borderColor: "#e0e0e0" }}>
          {/* Logo Section - Desktop */}
          <div className="hidden lg:flex lg:w-5/12 lg:flex-col lg:items-center lg:justify-center lg:p-8" style={{ backgroundColor: "#f8f9fa" }}>
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4" style={{ backgroundColor: "#e8f0fe" }}>
              <div className="w-16 h-16 rounded-lg flex items-center justify-center" style={{ backgroundColor: "#1967d2" }}>
                <User className="w-12 h-12 text-white" />
              </div>
            </div>
            <h2 className="text-xl font-bold mb-2" style={{ color: "#202124" }}>Junte-se a nós</h2>
            <p className="text-center text-sm" style={{ color: "#5f6368" }}>Crie sua conta e comece a usar nossa plataforma</p>
          </div>

          {/* Form Section */}
          <div className="p-6 lg:w-7/12 lg:p-8">
            {/* Header - Mobile */}
            <div className="text-center mb-6 lg:text-left">
              <div className="lg:hidden inline-flex items-center justify-center w-14 h-14 rounded-full mb-3" style={{ backgroundColor: "#e8f0fe" }}>
                <div className="w-11 h-11 rounded-lg flex items-center justify-center" style={{ backgroundColor: "#1967d2" }}>
                  <User className="w-6 h-6 text-white" />
                </div>
              </div>
              <h1 className="text-2xl font-bold mb-1" style={{ color: "#202124" }}>Criar Conta</h1>
              <p className="text-sm" style={{ color: "#5f6368" }}>Preencha seus dados para começar</p>
            </div>

            {/* Form */}
            <div className="space-y-3">
              {/* Name Input */}
              <div>
                <label htmlFor="name" className="block text-xs font-medium mb-1.5" style={{ color: "#202124" }}>Nome Completo</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-4 w-4" style={{ color: "#5f6368" }} />
                  </div>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isLoading}
                    className="block w-full pl-9 pr-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 transition disabled:opacity-50 placeholder-gray-400"
                    style={{ borderColor: errors.name ? "#d93025" : "#dadce0", color: "#202124" }}
                    placeholder="João Silva"
                  />
                </div>
                {errors.name && <p className="mt-1 text-xs" style={{ color: "#d93025" }}>{errors.name}</p>}
              </div>

              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block text-xs font-medium mb-1.5" style={{ color: "#202124" }}>Email Institucional</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4" style={{ color: "#5f6368" }} />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    className="block w-full pl-9 pr-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 transition disabled:opacity-50 placeholder-gray-400"
                    style={{ borderColor: errors.email ? "#d93025" : "#dadce0", color: "#202124" }}
                    placeholder="professor@escola.com.br"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs" style={{ color: "#d93025" }}>{errors.email}</p>}
              </div>

              {/* School Input */}
              <div>
                <label htmlFor="school" className="block text-xs font-medium mb-1.5" style={{ color: "#202124" }}>Instituição de Ensino</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Building className="h-4 w-4" style={{ color: "#5f6368" }} />
                  </div>
                  <input
                    id="school"
                    type="text"
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    disabled={isLoading}
                    className="block w-full pl-9 pr-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 transition disabled:opacity-50 placeholder-gray-400"
                    style={{ borderColor: errors.school ? "#d93025" : "#dadce0", color: "#202124" }}
                    placeholder="Escola Municipal..."
                  />
                </div>
                {errors.school && <p className="mt-1 text-xs" style={{ color: "#d93025" }}>{errors.school}</p>}
              </div>

              {/* Passwords in Grid on Desktop */}
              <div className="lg:grid lg:grid-cols-2 lg:gap-3 space-y-3 lg:space-y-0">
                {/* Password Input */}
                <div>
                  <label htmlFor="password" className="block text-xs font-medium mb-1.5" style={{ color: "#202124" }}>Senha</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-4 w-4" style={{ color: "#5f6368" }} />
                    </div>
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isLoading}
                      className="block w-full pl-9 pr-10 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 transition disabled:opacity-50 placeholder-gray-400"
                      style={{ borderColor: errors.password ? "#d93025" : "#dadce0", color: "#202124" }}
                      placeholder="Mínimo 8 caracteres"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      disabled={isLoading}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4 hover:opacity-75 transition" style={{ color: "#5f6368" }} /> : <Eye className="h-4 w-4 hover:opacity-75 transition" style={{ color: "#5f6368" }} />}
                    </button>
                  </div>
                  {errors.password && <p className="mt-1 text-xs" style={{ color: "#d93025" }}>{errors.password}</p>}
                </div>

                {/* Confirm Password Input */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-xs font-medium mb-1.5" style={{ color: "#202124" }}>Confirmar Senha</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-4 w-4" style={{ color: "#5f6368" }} />
                    </div>
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      disabled={isLoading}
                      className="block w-full pl-9 pr-10 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 transition disabled:opacity-50 placeholder-gray-400"
                      style={{ borderColor: errors.confirmPassword ? "#d93025" : "#dadce0", color: "#202124" }}
                      placeholder="Digite novamente"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      disabled={isLoading}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4 hover:opacity-75 transition" style={{ color: "#5f6368" }} /> : <Eye className="h-4 w-4 hover:opacity-75 transition" style={{ color: "#5f6368" }} />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="mt-1 text-xs" style={{ color: "#d93025" }}>{errors.confirmPassword}</p>}
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="pt-1">
                <label className="flex items-start cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    disabled={isLoading}
                    className="h-4 w-4 mt-0.5 border-gray-300 rounded"
                    style={{ accentColor: "#1967d2" }}
                  />
                  <span className="ml-2 text-xs" style={{ color: "#5f6368" }}>
                    Aceito os <a href="#" className="font-medium hover:opacity-75 transition" style={{ color: "#1967d2" }}>Termos de Uso</a> e a <a href="#" className="font-medium hover:opacity-75 transition" style={{ color: "#1967d2" }}>Política de Privacidade</a>
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full text-white py-2.5 px-4 rounded-lg text-sm font-semibold hover:shadow-lg focus:outline-none focus:ring-2 transition-all shadow-md disabled:opacity-50"
                style={{ backgroundColor: "#1967d2" }}
              >
                {isLoading ? "Criando..." : "Criar Conta"}
              </button>
            </div>

            {/* Login Link */}
            <p className="mt-4 text-center lg:text-left text-xs" style={{ color: "#5f6368" }}>
              Já tem uma conta?{" "}
              <button onClick={onLoginClick} disabled={isLoading} className="font-medium hover:opacity-75 transition" style={{ color: "#1967d2" }}>
                Fazer Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
