import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import "../styles/index.css";
import LoginPage from "../features/auth/Login";
import RegisterPage from "../features/auth/Register";
import HomePage from "../features/home/HomePage";
import Dashboard from "../features/Dashboard/Dashboard";

// Wrappers para componentes com navegação
function HomePageWrapper() {
  const navigate = useNavigate();
  return <HomePage onLoginClick={() => navigate('/login')} />;
}

function LoginPageWrapper() {
  const navigate = useNavigate();
  return (
    <LoginPage 
      onBackClick={() => navigate('/')}
      onLoginSuccess={() => navigate('/dashboard')}
      onRegisterClick={() => navigate('/register')}
    />
  );
}

function RegisterPageWrapper() {
  const navigate = useNavigate();
  return (
    <RegisterPage 
      onBackClick={() => navigate('/')}
      onRegisterSuccess={() => navigate('/dashboard')}
      onLoginClick={() => navigate('/login')}
    />
  );
}

function DashboardWrapper() {
  const navigate = useNavigate();
  return <Dashboard onLogout={() => navigate('/')} />;
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePageWrapper />} />
        <Route path="/login" element={<LoginPageWrapper />} />
        <Route path="/register" element={<RegisterPageWrapper />} />
        <Route path="/dashboard" element={<DashboardWrapper />} />
        {/* Redireciona qualquer rota não encontrada para home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;