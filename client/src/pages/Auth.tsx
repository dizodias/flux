import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '../components/ui/GlassCard';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Wallet, ArrowRight } from 'lucide-react'; // Ícones

export const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <div className="w-full max-w-md">
        
        {/* Cabeçalho Flutuante */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-white/5 border border-white/10 mb-4 backdrop-blur-md shadow-neon">
            <Wallet className="w-8 h-8 text-aurora-cyan" />
          </div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
            Flux Finance
          </h1>
          <p className="text-gray-400 mt-2">
            {isLogin ? 'Bem-vindo de volta ao fluxo.' : 'Comece a controlar seu futuro.'}
          </p>
        </div>

        {/* Card de Vidro com Animação de Troca */}
        <GlassCard className="border-t-white/30">
          <AnimatePresence mode="wait">
            <motion.form
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-4"
              onSubmit={(e) => e.preventDefault()}
            >
              {!isLogin && (
                <Input placeholder="Seu Nome" label="Nome Completo" type="text" />
              )}
              
              <Input placeholder="seu@email.com" label="Email" type="email" />
              <Input placeholder="••••••••" label="Senha" type="password" />
              
              {!isLogin && (
                <Input placeholder="••••••••" label="Confirmar Senha" type="password" />
              )}

              <Button type="submit" className="mt-2 group">
                {isLogin ? 'Entrar no Sistema' : 'Criar Conta Grátis'}
                <ArrowRight className="w-4 h-4 inline-block ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.form>
          </AnimatePresence>

          {/* Footer do Card */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              {isLogin ? 'Ainda não tem conta?' : 'Já tem uma conta?'}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-aurora-cyan hover:text-aurora-pink transition-colors font-medium underline decoration-transparent hover:decoration-aurora-pink underline-offset-4"
              >
                {isLogin ? 'Crie agora' : 'Faça login'}
              </button>
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};