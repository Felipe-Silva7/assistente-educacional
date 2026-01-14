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
import { ApiError } from "../../lib/api";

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
  const { register } = useAuth();

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [school, setSchool] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);
  const [acceptTerms, setAcceptTerms] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);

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
      newErrors.password =
        "Senha deve conter letras maiúsculas, minúsculas e números";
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
        const loggedIn = await register(name, email, school, password);
        if (loggedIn) {
          if (onRegisterSuccess) onRegisterSuccess();
          return;
        }
        alert("Conta criada com sucesso! Agora faça login para continuar.");
        if (onLoginClick) onLoginClick();
      } catch (error) {
        console.error("Erro no cadastro:", error);
        if (error instanceof ApiError) {
          setErrors({ email: error.message });
        } else if (error instanceof Error) {
          setErrors({ email: error.message });
        } else {
          setErrors({ email: "Não foi possível criar a conta" });
        }
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 py-12">
      {/* Back Button */}
      {onBackClick && (
        <button
          onClick={onBackClick}
          className="
      fixed top-6 left-6
      flex items-center gap-2
      px-4 py-2
      rounded-lg
      text-sm font-medium
      text-[#5f6368]
      transition-all duration-200
      hover:text-[#202124]
      hover:bg-[#f1f3f4]
    "
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>
      )}

      <div className="w-full max-w-md">
        <div
          className="bg-white rounded-2xl shadow-lg p-8 border"
          style={{ borderColor: "#e0e0e0" }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
              style={{ backgroundColor: "#e8f0fe" }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: "#1967d2" }}
              >
                <User className="w-7 h-7 text-white" />
              </div>
            </div>
            <h1
              className="text-3xl font-bold mb-2"
              style={{ color: "#202124" }}
            >
              Criar Conta
            </h1>
            <p className="text-base" style={{ color: "#5f6368" }}>
              Preencha seus dados para começar
            </p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            {/* Name Input */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium mb-2"
                style={{ color: "#202124" }}
              >
                Nome Completo
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5" style={{ color: "#5f6368" }} />
                </div>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 transition`}
                  style={{
                    borderColor: errors.name ? "#d93025" : "#dadce0",
                    color: "#202124",
                  }}
                  placeholder="João Silva"
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-sm" style={{ color: "#d93025" }}>
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email Input */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-2"
                style={{ color: "#202124" }}
              >
                Email Institucional
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5" style={{ color: "#5f6368" }} />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 transition`}
                  style={{
                    borderColor: errors.email ? "#d93025" : "#dadce0",
                    color: "#202124",
                  }}
                  placeholder="professor@escola.com.br"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm" style={{ color: "#d93025" }}>
                  {errors.email}
                </p>
              )}
            </div>

            {/* School Input */}
            <div>
              <label
                htmlFor="school"
                className="block text-sm font-medium mb-2"
                style={{ color: "#202124" }}
              >
                Instituição de Ensino
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Building className="h-5 w-5" style={{ color: "#5f6368" }} />
                </div>
                <input
                  id="school"
                  type="text"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 transition`}
                  style={{
                    borderColor: errors.school ? "#d93025" : "#dadce0",
                    color: "#202124",
                  }}
                  placeholder="Escola Municipal..."
                />
              </div>
              {errors.school && (
                <p className="mt-1 text-sm" style={{ color: "#d93025" }}>
                  {errors.school}
                </p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-2"
                style={{ color: "#202124" }}
              >
                Senha
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5" style={{ color: "#5f6368" }} />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`block w-full pl-10 pr-12 py-3 border rounded-lg focus:outline-none focus:ring-2 transition`}
                  style={{
                    borderColor: errors.password ? "#d93025" : "#dadce0",
                    color: "#202124",
                  }}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff
                      className="h-5 w-5 hover:opacity-75 transition"
                      style={{ color: "#5f6368" }}
                    />
                  ) : (
                    <Eye
                      className="h-5 w-5 hover:opacity-75 transition"
                      style={{ color: "#5f6368" }}
                    />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm" style={{ color: "#d93025" }}>
                  {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password Input */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium mb-2"
                style={{ color: "#202124" }}
              >
                Confirmar Senha
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5" style={{ color: "#5f6368" }} />
                </div>
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`block w-full pl-10 pr-12 py-3 border rounded-lg focus:outline-none focus:ring-2 transition`}
                  style={{
                    borderColor: errors.confirmPassword ? "#d93025" : "#dadce0",
                    color: "#202124",
                  }}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showConfirmPassword ? (
                    <EyeOff
                      className="h-5 w-5 hover:opacity-75 transition"
                      style={{ color: "#5f6368" }}
                    />
                  ) : (
                    <Eye
                      className="h-5 w-5 hover:opacity-75 transition"
                      style={{ color: "#5f6368" }}
                    />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm" style={{ color: "#d93025" }}>
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="pt-2">
              <label className="flex items-start cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="h-4 w-4 mt-0.5 border-gray-300 rounded"
                  style={{ accentColor: "#1967d2" }}
                />
                <span className="ml-2 text-sm" style={{ color: "#5f6368" }}>
                  Aceito os{" "}
                  <a
                    href="#"
                    className="font-medium hover:opacity-75 transition"
                    style={{ color: "#1967d2" }}
                  >
                    Termos de Uso
                  </a>{" "}
                  e a{" "}
                  <a
                    href="#"
                    className="font-medium hover:opacity-75 transition"
                    style={{ color: "#1967d2" }}
                  >
                    Política de Privacidade
                  </a>
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full text-white py-3 px-4 rounded-lg font-semibold hover:shadow-lg focus:outline-none focus:ring-2 transition-all shadow-md"
              style={{ backgroundColor: "#1967d2" }}
            >
              {isLoading ? "Criando..." : "Criar Conta"}
            </button>
          </div>

          {/* Login Link */}
          <p className="mt-6 text-center text-sm" style={{ color: "#5f6368" }}>
            Já tem uma conta?{" "}
            <button
              onClick={onLoginClick}
              className="font-medium hover:opacity-75 transition"
              style={{ color: "#1967d2" }}
            >
              Fazer Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
