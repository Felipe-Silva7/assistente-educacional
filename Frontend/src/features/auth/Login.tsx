import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, ArrowLeft } from "lucide-react";
import { useAuth } from "../../app/AuthContext";
import { ApiError } from "../../lib/api";
import Logo from "../../assets/images/logo-removebg.png";

interface FormErrors {
  email?: string;
  password?: string;
}

interface LoginPageProps {
  onBackClick?: () => void;
  onLoginSuccess?: () => void;
  onRegisterClick?: () => void;
  onForgotPasswordClick?: () => void;
}

export default function LoginPage({
  onBackClick,
  onLoginSuccess,
  onRegisterClick,
  onForgotPasswordClick,
}: LoginPageProps) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Usa o contexto de autenticação
  const { login } = useAuth();

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!email) {
      newErrors.email = "Email é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email inválido";
    }

    if (!password) {
      newErrors.password = "Senha é obrigatória";
    } else if (password.length < 6) {
      newErrors.password = "Senha deve ter no mínimo 6 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (validateForm()) {
      setIsLoading(true);

      try {
        // Usa a função login do contexto
        const success = await login(email, password, rememberMe);

        if (success && onLoginSuccess) {
          onLoginSuccess();
        }
      } catch (error) {
        console.error("Erro no login:", error);
        if (error instanceof ApiError) {
          setErrors({ password: error.message });
        } else if (error instanceof Error) {
          setErrors({ password: error.message });
        } else {
          setErrors({ password: "Não foi possível realizar o login" });
        }
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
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
          z-10
          "
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>
      )}

      {/* Container responsivo */}
      <div className="w-full max-w-md lg:max-w-4xl">
        <div
          className="bg-white rounded-2xl shadow-lg border lg:flex lg:overflow-hidden"
          style={{ borderColor: "#e0e0e0" }}
        >
          {/* Logo Section - Apenas em telas grandes */}
          <div
            className="hidden lg:flex lg:w-5/12 lg:flex-col lg:items-center lg:justify-center lg:p-12"
            style={{ backgroundColor: "#f8f9fa" }}
          >
            <img src={Logo} alt="Logo" className="w-56 h-56 rounded-full" />
            <p className="text-center text-base" style={{ color: "#5f6368" }}>
              Acesse sua conta de forma segura
            </p>
          </div>

          {/* Form Section */}
          <div className="p-8 lg:w-7/12 lg:p-12">
            {/* Header - Mobile */}
            <div className="text-center mb-8 lg:text-left">
              <div className="lg:hidden inline-flex items-center justify-center">
                <img src={Logo} alt="Logo" className="w-25 h-25 rounded-full" />
              </div>
              <h1
                className="text-3xl font-bold mb-2"
                style={{ color: "#202124" }}
              >
                Bem-vindo
              </h1>
              <p className="text-base" style={{ color: "#5f6368" }}>
                Entre na sua conta para continuar
              </p>
            </div>

            {/* Form */}
            <div className="space-y-5">
              {/* Email Input */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#202124" }}
                >
                  Email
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
                    disabled={isLoading}
                    className="block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 transition disabled:opacity-50 placeholder-gray-400"
                    style={{
                      borderColor: errors.email ? "#d93025" : "#dadce0",
                      color: "#202124",
                    }}
                    placeholder="seu@email.com"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm" style={{ color: "#d93025" }}>
                    {errors.email}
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
                    disabled={isLoading}
                    className="block w-full pl-10 pr-12 py-3 border rounded-lg focus:outline-none focus:ring-2 transition disabled:opacity-50 placeholder-gray-400"
                    style={{
                      borderColor: errors.password ? "#d93025" : "#dadce0",
                      color: "#202124",
                    }}
                    placeholder="Digite sua senha"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    disabled={isLoading}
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

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    disabled={isLoading}
                    className="h-4 w-4 border-gray-300 rounded"
                    style={{ accentColor: "#1967d2" }}
                  />
                  <span className="ml-2 text-sm" style={{ color: "#5f6368" }}>
                    Manter conectado
                  </span>
                </label>
                <button
                  onClick={onForgotPasswordClick}
                  disabled={isLoading}
                  className="text-sm font-medium hover:opacity-75 transition"
                  style={{ color: "#1967d2" }}
                >
                  Esqueceu a senha?
                </button>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full text-white py-3 px-4 rounded-lg font-semibold hover:shadow-lg focus:outline-none focus:ring-2 transition-all shadow-md disabled:opacity-50"
                style={{ backgroundColor: "#1967d2" }}
              >
                {isLoading ? "Entrando..." : "Entrar"}
              </button>
            </div>

            {/* Sign Up Link */}
            <p
              className="mt-6 text-center lg:text-left text-sm"
              style={{ color: "#5f6368" }}
            >
              Não tem uma conta?{" "}
              <button
                onClick={onRegisterClick}
                disabled={isLoading}
                className="font-medium hover:opacity-75 transition"
                style={{ color: "#1967d2" }}
              >
                Cadastre-se
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
