import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';

import { Landing } from './pages/Landing'; // <--- IMPORTAMOS A LANDING PAGE
import { AuthPage } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { LiquidBackground } from './components/layout/LiquidBackground';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      {/* Background Global - O vídeo "líquido" maravilhoso continua no fundo de tudo */}
      <LiquidBackground />
      
      {/* Notificações Sênior */}
      <Toaster richColors position="top-right" theme="system" />

      <Routes>
        {/* A nova Vitrine fica na raiz */}
        <Route path="/" element={<Landing />} />
        
        {/* Movemos a Autenticação para /auth */}
        <Route path="/auth" element={<AuthPage />} />
        
        {/* Dashboard Protegido */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;