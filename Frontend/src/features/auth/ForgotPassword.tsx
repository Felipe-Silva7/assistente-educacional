import { useState } from "react";
import { Mail, ArrowLeft, CheckCircle, Brain } from "lucide-react";

interface FormErrors {
  email?: string;
}

interface ForgotPasswordPageProps {
  onBackClick?: () => void;
  onLoginClick?: () => void;
}

export default function ForgotPasswordPage({
  onBackClick,
  onLoginClick,
}: ForgotPasswordPageProps) {
  const [email, setEmail] = useState<string>("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [emailSent, setEmailSent] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!email) {
      newErrors.email = "Email é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email inválido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (validateForm()) {
      setIsLoading(true);

      // Simula envio de email (substituir por chamada à API)
      setTimeout(() => {
        console.log("Recuperação de senha para:", email);
        setIsLoading(false);
        setEmailSent(true);
      }, 2000);
    }
  };

  const handleResend = () => {
    setIsLoading(true);

    setTimeout(() => {
      console.log("Reenviando email para:", email);
      setIsLoading(false);
      alert("Email reenviado com sucesso!");
    }, 1500);
  };

  if (emailSent) {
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
    "
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
        )}

        <div className="w-full max-w-md">
          <div
            className="bg-white rounded-2xl shadow-lg p-8 border text-center"
            style={{ borderColor: "#e0e0e0" }}
          >
            {/* Success Icon */}
            <div
              className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
              style={{ backgroundColor: "#e6f4ea" }}
            >
              <CheckCircle className="w-12 h-12" style={{ color: "#188038" }} />
            </div>

            <h1
              className="text-3xl font-bold mb-4"
              style={{ color: "#202124" }}
            >
              Email Enviado!
            </h1>

            <p className="text-base mb-6" style={{ color: "#5f6368" }}>
              Enviamos um link de recuperação para:
            </p>

            <div
              className="p-4 rounded-lg mb-6"
              style={{ backgroundColor: "#f8f9fa" }}
            >
              <p className="font-medium" style={{ color: "#1967d2" }}>
                {email}
              </p>
            </div>

            <p className="text-sm mb-6" style={{ color: "#5f6368" }}>
              Verifique sua caixa de entrada e siga as instruções para redefinir
              sua senha. O link expira em 1 hora.
            </p>

            <div className="space-y-3">
              <button
                onClick={onLoginClick}
                className="w-full text-white py-3 px-4 rounded-lg font-semibold hover:shadow-lg transition-all shadow-md"
                style={{ backgroundColor: "#1967d2" }}
              >
                Voltar ao Login
              </button>

              <button
                onClick={handleResend}
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-lg font-medium border hover:bg-gray-50 transition-all disabled:opacity-50"
                style={{ borderColor: "#dadce0", color: "#5f6368" }}
              >
                {isLoading ? "Enviando..." : "Reenviar Email"}
              </button>
            </div>

            <div
              className="mt-6 p-4 rounded-lg"
              style={{ backgroundColor: "#fef7e0" }}
            >
              <p className="text-sm" style={{ color: "#5f6368" }}>
                💡 <strong>Dica:</strong> Verifique também sua pasta de spam ou
                lixo eletrônico.
              </p>
            </div>
          </div>

          {/* Footer */}
          <p className="mt-8 text-center text-sm" style={{ color: "#5f6368" }}>
            © {new Date().getFullYear()} EduAI Professor. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    );
  }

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
                <Brain className="w-7 h-7 text-white" />
              </div>
            </div>
            <h1
              className="text-3xl font-bold mb-2"
              style={{ color: "#202124" }}
            >
              Esqueceu sua senha?
            </h1>
            <p className="text-base" style={{ color: "#5f6368" }}>
              Sem problemas! Digite seu email e enviaremos instruções para
              redefinir sua senha.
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
                  className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 transition`}
                  style={{
                    borderColor: errors.email ? "#d93025" : "#dadce0",
                    color: "#202124",
                  }}
                  placeholder="seu@email.com"
                  disabled={isLoading}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm" style={{ color: "#d93025" }}>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full text-white py-3 px-4 rounded-lg font-semibold hover:shadow-lg focus:outline-none focus:ring-2 transition-all shadow-md disabled:opacity-50"
              style={{ backgroundColor: "#1967d2" }}
            >
              {isLoading ? "Enviando..." : "Enviar Link de Recuperação"}
            </button>
          </div>

          {/* Back to Login Link */}
          <div className="mt-6 text-center">
            <button
              onClick={onLoginClick}
              className="text-sm font-medium hover:opacity-75 transition inline-flex items-center gap-2"
              style={{ color: "#1967d2" }}
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar ao Login
            </button>
          </div>

          {/* Info Box */}
          <div
            className="mt-6 p-4 rounded-lg border"
            style={{ borderColor: "#e0e0e0", backgroundColor: "#f8f9fa" }}
          >
            <p className="text-sm" style={{ color: "#5f6368" }}>
              <strong>Não recebeu o email?</strong> Verifique se o endereço está
              correto e confira sua pasta de spam. Caso precise de ajuda, entre
              em contato com o suporte.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
