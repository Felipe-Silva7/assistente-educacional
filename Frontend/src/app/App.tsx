import { useState } from 'react';
import "../styles/index.css";
import LoginPage from "../features/auth/Login"
import HomePage from "../features/home/HomePage"

export function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'login'>('home');
   if (currentPage === 'login') {
    return <LoginPage />;
  }

  return <HomePage onLoginClick={() => setCurrentPage('login')} />;
}

export default App;
