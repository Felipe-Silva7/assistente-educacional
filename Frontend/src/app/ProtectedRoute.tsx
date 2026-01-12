import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * Componente que protege rotas, permitindo acesso apenas a usuários autenticados
 */
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  // Verifica se o usuário está autenticado
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  
  // Se não estiver autenticado, redireciona para login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  // Se estiver autenticado, renderiza o componente filho
  return <>{children}</>;
}