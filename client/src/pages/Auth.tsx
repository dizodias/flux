import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '../components/ui/GlassCard';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Wallet, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let response;
      
      if (isLogin) {
        // --- LOGIN ---
        response = await api.post('/auth/login', {
          email: formData.email,
          password: formData.password
        });
        toast.success('Bem-vindo de volta!');
      } else {
        // --- REGISTRO ---
        if (formData.password !== formData.confirmPassword) {
          toast.error("As senhas não coincidem!");
          setIsLoading(false);
          return;
        }
        response = await api.post('/auth/register', {
          name: formData.name,
          email: formData.email,
          password: formData.password
        });
        toast.success('Conta criada com sucesso!');
      }

      const { token, name, preferences } = response.data.data;
      localStorage.setItem('flux_token', token);
      localStorage.setItem('flux_user_name', name); 
      
      if (preferences) {
        if (preferences.language) localStorage.setItem('flux_lang', preferences.language);
        if (preferences.theme) localStorage.setItem('flux_theme', preferences.theme);
      }

      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);

    } catch (err: any) {
      const message = err.response?.data?.error || err.message || "Ocorreu um erro inesperado.";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <div className="w-full max-w-md">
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

        <GlassCard className="border-t-white/30">
          <AnimatePresence mode="wait">
            <motion.form
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-4"
              onSubmit={handleSubmit}
            >
              {!isLogin && (
                <Input name="name" placeholder="Seu Nome" label="Nome Completo" value={formData.name} onChange={handleChange} required />
              )}
              <Input name="email" placeholder="seu@email.com" label="Email" type="email" value={formData.email} onChange={handleChange} required />
              <Input name="password" placeholder="••••••••" label="Senha" type="password" value={formData.password} onChange={handleChange} required />
              {!isLogin && (
                <Input name="confirmPassword" placeholder="••••••••" label="Confirmar Senha" type="password" value={formData.confirmPassword} onChange={handleChange} required />
              )}

              <Button type="submit" className="mt-2 group" isLoading={isLoading}>
                {isLogin ? 'Entrar no Sistema' : 'Criar Conta Grátis'}
                {!isLoading && <ArrowRight className="w-4 h-4 inline-block ml-2 group-hover:translate-x-1 transition-transform" />}
              </Button>
            </motion.form>
          </AnimatePresence>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              {isLogin ? 'Ainda não tem conta?' : 'Já tem uma conta?'}
              <button 
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setFormData({ name: '', email: '', password: '', confirmPassword: '' });
                }}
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