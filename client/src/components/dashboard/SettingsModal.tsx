import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, User, Monitor, Moon, Sun } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { toast } from 'sonner';
import api from '../../services/api';
import { translations } from '../../utils/translations';

// --- Interfaces ---

export interface Preferences {
  showExpenseChart: boolean;
  showIncomeChart: boolean;
  showChartPercentages: boolean;
  currency?: string;
  language?: string;
  theme?: string;
}

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  currentLang: 'pt' | 'en';
  setLang: (lang: 'pt' | 'en') => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  preferences: Preferences;
  setPreferences: (p: Preferences) => void;
}

// --- Component ---

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen, onClose, onLogout, currentLang, setLang, isDark, setIsDark, preferences, setPreferences
}) => {
  
  // --- State & Hooks ---
  
  const [activeTab, setActiveTab] = useState<'profile' | 'prefs'>('profile');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const t = translations[currentLang].settings;

  useEffect(() => {
    const storedName = localStorage.getItem('flux_user_name') || '';
    setName(storedName);
  }, [isOpen]);

  if (!isOpen) return null;

  // --- Handlers ---

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload: { name: string; password?: string } = { name };
      if (password) payload.password = password;
      const response = await api.put('/auth/profile', payload);
      
      localStorage.setItem('flux_user_name', response.data.data.name);
      toast.success(currentLang === 'pt' ? 'Perfil atualizado!' : 'Profile updated!');
    } catch {
      toast.error('Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  const updatePreference = async <K extends keyof Preferences>(key: K, value: Preferences[K]) => {
    const updated = { ...preferences, [key]: value };
    setPreferences(updated); // Optimistic UI update
    
    try {
      await api.put('/auth/profile', { preferences: updated });
    } catch {
      console.error('Failed to save preference');
      toast.error('Failed to save preferences');
    }
  };

  const handleSetLang = async (newLang: 'pt' | 'en') => {
    setLang(newLang);
    await updatePreference('language', newLang);
  };

  const handleSetTheme = async (newTheme: 'dark' | 'light') => {
    setIsDark(newTheme === 'dark');
    await updatePreference('theme', newTheme);
  };

  // --- UI Components ---

  const ToggleSwitch = ({ label, checked, onChange }: { label: string, checked: boolean, onChange: () => void }) => (
    <div className="flex items-center justify-between p-3 rounded-lg border border-white/10 bg-white/5">
      <span className="text-sm text-gray-300">{label}</span>
      <button type="button" onClick={onChange} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? 'bg-aurora-cyan' : 'bg-gray-600'}`}>
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    </div>
  );

  // --- Render ---

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}/>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative z-10 w-full max-w-lg">
        <GlassCard className="border-t-white/30 bg-gray-900/95 overflow-hidden p-0">
          
          <div className="flex justify-between items-center p-6 border-b border-white/10">
            <h2 className="text-xl font-bold text-white">{t.title}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={24} /></button>
          </div>

          <div className="flex flex-col md:flex-row min-h-[350px]">
            {/* Sidebar */}
            <div className="w-full md:w-1/3 border-r border-white/10 bg-white/5">
              <button onClick={() => setActiveTab('profile')} className={`w-full text-left p-4 flex items-center gap-3 transition-colors ${activeTab === 'profile' ? 'bg-aurora-cyan/10 text-aurora-cyan border-r-2 border-aurora-cyan' : 'text-gray-400 hover:text-white'}`}><User size={18} /> {t.profile}</button>
              <button onClick={() => setActiveTab('prefs')} className={`w-full text-left p-4 flex items-center gap-3 transition-colors ${activeTab === 'prefs' ? 'bg-aurora-cyan/10 text-aurora-cyan border-r-2 border-aurora-cyan' : 'text-gray-400 hover:text-white'}`}><Monitor size={18} /> {t.prefs}</button>
            </div>

            {/* Content Area */}
            <div className="w-full md:w-2/3 p-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
              {activeTab === 'profile' ? (
                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <Input label={t.name} value={name} onChange={e => setName(e.target.value)} />
                  <Input label={t.pass} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••" />
                  <div className="pt-4 space-y-3">
                    <Button type="submit" isLoading={loading} className="w-full">{t.saveBtn}</Button>
                    <Button type="button" variant="outline" onClick={onLogout} className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10">{t.logout}</Button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  {/* Theme & Language */}
                  <div className="space-y-4 border-b border-white/10 pb-4">
                    <div>
                      <label className="text-sm text-gray-400 mb-2 block">{t.language}</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button type="button" onClick={() => handleSetLang('pt')} className={`p-2 rounded-lg border ${currentLang === 'pt' ? 'bg-aurora-purple/20 border-aurora-purple text-white' : 'border-white/10 text-gray-400'}`}>🇧🇷 PT</button>
                        <button type="button" onClick={() => handleSetLang('en')} className={`p-2 rounded-lg border ${currentLang === 'en' ? 'bg-aurora-purple/20 border-aurora-purple text-white' : 'border-white/10 text-gray-400'}`}>🇺🇸 EN</button>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-2 block">{t.theme}</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button type="button" onClick={() => handleSetTheme('dark')} className={`p-2 rounded-lg border flex items-center justify-center gap-2 ${isDark ? 'bg-blue-500/20 border-blue-500 text-white' : 'border-white/10 text-gray-400'}`}><Moon size={18}/> Dark</button>
                        <button type="button" onClick={() => handleSetTheme('light')} className={`p-2 rounded-lg border flex items-center justify-center gap-2 ${!isDark ? 'bg-yellow-500/20 border-yellow-500 text-white' : 'border-white/10 text-gray-400'}`}><Sun size={18}/> Light</button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Currency & Dashboard Preferences */}
                  <div className="space-y-3">
                    <div className="mb-4">
                      <label className="text-sm text-gray-400 mb-2 block">{t.currency}</label>
                      <select 
                        value={preferences.currency || 'BRL'} 
                        onChange={(e) => updatePreference('currency', e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-aurora-purple/50 focus:bg-white/5 transition-all text-sm appearance-none [&>option]:bg-gray-900"
                      >
                        <option value="BRL">BRL (R$)</option>
                        <option value="USD">USD ($)</option>
                        <option value="EUR">EUR (€)</option>
                        <option value="GBP">GBP (£)</option>
                      </select>
                    </div>

                    <label className="text-sm text-gray-400 mb-2 block pt-2">Dashboard Widgets</label>
                    <ToggleSwitch label={t.showExpenses} checked={preferences.showExpenseChart} onChange={() => updatePreference('showExpenseChart', !preferences.showExpenseChart)} />
                    <ToggleSwitch label={t.showIncomes} checked={preferences.showIncomeChart} onChange={() => updatePreference('showIncomeChart', !preferences.showIncomeChart)} />
                    <ToggleSwitch label={t.showPercents} checked={preferences.showChartPercentages} onChange={() => updatePreference('showChartPercentages', !preferences.showChartPercentages)} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};