// --- Dependencies ---
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, ArrowRight, AlertCircle } from 'lucide-react';

// --- UI Components ---
import { GlassCard } from '../components/ui/GlassCard';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

// --- Services ---
import { isAxiosError } from 'axios';
import api from '../services/api';

export const AuthPage: React.FC = () => {
  // --- Local State ---
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // --- Handlers ---
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      let response;
      
      if (isLogin) {
        response = await api.post('/auth/login', {
          email: formData.email,
          password: formData.password
        });
      } else {
        if (formData.password !== formData.confirmPassword) {
          throw new Error("Passwords do not match.");
        }
        
        response = await api.post('/auth/register', {
          name: formData.name,
          email: formData.email,
          password: formData.password
        });
      }

      // Extract and persist session data
      const { token, name } = response.data.data;
      localStorage.setItem('flux_token', token);
      localStorage.setItem('flux_user_name', name);
      
      // Force navigation to clear state and reload context
      window.location.href = '/dashboard';

    } catch (err) {
      const message = isAxiosError<{ error?: string }>(err)
        ? err.response?.data?.error || err.message
        : err instanceof Error
          ? err.message
          : 'An unexpected error occurred.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  // --- Render ---
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <div className="w-full max-w-md">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-white/5 border border-white/10 mb-4 backdrop-blur-md shadow-neon">
            <Wallet className="w-8 h-8 text-aurora-cyan" />
          </div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
            Flux Finance
          </h1>
          <p className="text-gray-400 mt-2">
            {isLogin ? 'Welcome back to the flow.' : 'Start controlling your future.'}
          </p>
        </div>

        {/* Form Section */}
        <GlassCard className="border-t-white/30">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/20 border border-red-500/50 text-red-200 text-sm flex items-center gap-2">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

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
                <Input 
                  name="name" 
                  placeholder="Your Name" 
                  label="Full Name" 
                  value={formData.name}
                  onChange={handleChange}
                />
              )}
              
              <Input 
                name="email" 
                placeholder="your@email.com" 
                label="Email" 
                type="email" 
                value={formData.email}
                onChange={handleChange}
              />
              
              <Input 
                name="password" 
                placeholder="••••••••" 
                label="Password" 
                type="password" 
                value={formData.password}
                onChange={handleChange}
              />
              
              {!isLogin && (
                <Input 
                  name="confirmPassword" 
                  placeholder="••••••••" 
                  label="Confirm Password" 
                  type="password" 
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
              )}

              <Button type="submit" className="mt-2 group" isLoading={isLoading}>
                {isLogin ? 'Sign In' : 'Create Free Account'}
                {!isLoading && <ArrowRight className="w-4 h-4 inline-block ml-2 group-hover:translate-x-1 transition-transform" />}
              </Button>
            </motion.form>
          </AnimatePresence>

          {/* Toggle Auth Mode */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              {isLogin ? "Don't have an account yet?" : 'Already have an account?'}
              <button 
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError(null);
                  setFormData({ name: '', email: '', password: '', confirmPassword: '' });
                }}
                className="ml-2 text-aurora-cyan hover:text-aurora-pink transition-colors font-medium underline decoration-transparent hover:decoration-aurora-pink underline-offset-4"
              >
                {isLogin ? 'Sign up now' : 'Sign in'}
              </button>
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};