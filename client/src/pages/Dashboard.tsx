import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, TrendingUp, Wallet, PiggyBank, Plus, Trash2, Pencil, ChevronLeft, ChevronRight, LogOut, Target } from 'lucide-react';
import { toast } from 'sonner';

import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { NewTransactionModal } from '../components/dashboard/NewTransactionModal';
import { CategoryChart } from '../components/dashboard/CategoryChart';
import { SettingsModal } from '../components/dashboard/SettingsModal';
import type { Preferences } from '../components/dashboard/SettingsModal';
import { NewVaultModal } from '../components/dashboard/NewVaultModal';
import { VaultAddMoneyModal } from '../components/dashboard/VaultAddMoneyModal';

import api from '../services/api';
import { formatCurrency, formatDate } from '../utils/format';
import { translations } from '../utils/translations';

// --- Interfaces ---

interface Transaction { 
  _id: string; 
  title: string; 
  amount: number; 
  type: 'income' | 'expense'; 
  category: string; 
  date: string; 
}

interface Vault { 
  _id: string; 
  name: string; 
  targetAmount: number; 
  currentAmount: number; 
  color: string; 
}

// --- Component ---

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  // --- Global State ---

  const [lang, setLang] = useState<'pt'|'en'>(() => (localStorage.getItem('flux_lang') as 'pt'|'en') || 'en');
  const [isDark, setIsDark] = useState(() => localStorage.getItem('flux_theme') !== 'light');
  const [preferences, setPreferences] = useState<Preferences>({ 
    showExpenseChart: true, 
    showIncomeChart: false, 
    showChartPercentages: true, 
    currency: 'BRL' 
  });
  const [currentDate, setCurrentDate] = useState(new Date());

  // --- Domain State ---

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [vaults, setVaults] = useState<Vault[]>([]);
  const [summary, setSummary] = useState({ income: 0, expense: 0, total: 0 });
  
  // --- UI State ---

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isVaultModalOpen, setIsVaultModalOpen] = useState(false);
  const [vaultToAddMoney, setVaultToAddMoney] = useState<string | null>(null);
  const [transactionToEdit, setTransactionToEdit] = useState<Transaction | null>(null);
  
  const [greeting, setGreeting] = useState('');
  const [firstName, setFirstName] = useState('');
  const t = translations[lang];

  // --- Effects ---

  useEffect(() => {
    localStorage.setItem('flux_lang', lang);
    localStorage.setItem('flux_theme', isDark ? 'dark' : 'light');
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [lang, isDark]);

  useEffect(() => {
    const initUser = async () => {
      const fullName = localStorage.getItem('flux_user_name') || 'User';
      setFirstName(fullName.split(' ')[0]);
      
      const hour = new Date().getHours();
      if (hour >= 0 && hour < 12) setGreeting(t.greeting.m);
      else if (hour >= 12 && hour < 18) setGreeting(t.greeting.a);
      else setGreeting(t.greeting.n);

      try {
        const res = await api.get('/auth/profile');
        if (res.data.data.preferences) setPreferences(res.data.data.preferences);
      } catch (e) { 
        console.error('Error loading profile'); 
      }
    };
    initUser();
  }, [lang, t.greeting]);

  const fetchData = async () => {
    try {
      const m = currentDate.getMonth() + 1;
      const y = currentDate.getFullYear();
      
      const tRes = await api.get(`/transactions?month=${m}&year=${y}`);
      const tData = tRes.data.data;
      setTransactions(tData);
      
      const inc = tData.filter((t: any) => t.type === 'income').reduce((a: number, c: any) => a + c.amount, 0);
      const exp = tData.filter((t: any) => t.type === 'expense').reduce((a: number, c: any) => a + c.amount, 0);
      setSummary({ income: inc, expense: exp, total: inc - exp });

      const vRes = await api.get('/vaults');
      setVaults(vRes.data.data);

    } catch (error) { 
      toast.error(lang === 'pt' ? 'Erro ao carregar dados' : 'Failed to fetch data'); 
    }
  };

  useEffect(() => { 
    fetchData(); 
  }, [currentDate]);

  // --- Handlers ---

  const handlePrevMonth = () => setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  
  const handleDeleteVault = async (id: string) => {
    if (confirm(t.vaults.deleteTip + '?')) {
      try {
        await api.delete(`/vaults/${id}`);
        toast.success(lang === 'pt' ? 'Cofre removido!' : 'Vault deleted!');
        fetchData();
      } catch (err) {
        toast.error('Erro ao deletar cofre');
      }
    }
  };

  const handleOpenNew = () => { setTransactionToEdit(null); setIsModalOpen(true); };
  const handleEdit = (t: Transaction) => { setTransactionToEdit(t); setIsModalOpen(true); };
  
  const handleDelete = async (id: string) => {
    if (confirm('Delete transaction?')) {
      try {
        await api.delete(`/transactions/${id}`);
        toast.success(lang === 'pt' ? 'Transação removida!' : 'Transaction deleted!');
        setCurrentDate(new Date(currentDate.getTime())); 
      } catch(err) {
        toast.error('Erro ao deletar transação');
      }
    }
  };
  
  const handleLogout = () => { localStorage.clear(); navigate('/'); };

  // --- UI Helpers ---

  const locale = lang === 'pt' ? 'pt-BR' : 'en-US';
  const monthName = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(currentDate);
  const currency = preferences.currency || 'BRL';
  
  const textLightStyle = !isDark ? 'text-gray-800' : 'text-white';
  const subTextLightStyle = !isDark ? 'text-gray-500' : 'text-gray-400';
  const cardLightStyle = !isDark ? 'bg-white border-gray-100 shadow-sm' : '';

  // --- Render ---

  return (
    <div className="relative min-h-screen">
      {!isDark && <div className="fixed inset-0 bg-[#f8f9fa] z-0 transition-colors duration-500" />}

      <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6 relative z-10 pb-24">
        
        {/* --- HEADER --- */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h1 className={`text-3xl md:text-4xl font-bold tracking-tight ${textLightStyle}`}>
              Olá, <span className="text-transparent bg-clip-text bg-gradient-to-r from-aurora-cyan to-aurora-purple">{firstName}</span> 👋
            </h1>
            <div className={`flex items-center gap-2 mt-2 ${subTextLightStyle}`}>
              <span className={`font-medium text-lg ${!isDark ? 'text-gray-700' : 'text-gray-200'}`}>{greeting}.</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
            <div className={`flex items-center justify-between w-full md:w-auto px-2 py-1.5 rounded-xl border ${!isDark ? 'bg-white border-gray-200 shadow-sm' : 'bg-white/5 border-white/10'}`}>
              <button onClick={handlePrevMonth} className="p-1 rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-colors"><ChevronLeft size={20} className={textLightStyle} /></button>
              <span className={`font-bold w-36 text-center capitalize ${textLightStyle}`}>{monthName}</span>
              <button onClick={handleNextMonth} className="p-1 rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-colors"><ChevronRight size={20} className={textLightStyle} /></button>
            </div>

            <div className="flex gap-2 w-full md:w-auto">
              <button onClick={() => setIsSettingsOpen(true)} className={`px-4 py-2 rounded-xl border transition-all flex items-center justify-center ${!isDark ? 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 shadow-sm' : 'bg-transparent border-white/10 text-white hover:bg-white/5'}`}>
                <Settings size={20} />
              </button>
              <Button onClick={handleOpenNew} className="flex-[3] md:flex-none flex items-center justify-center gap-2 py-3 md:py-2">
                <Plus size={18} /> {t.header.newTransaction}
              </Button>
              <button onClick={handleLogout} className={`px-4 py-2 rounded-xl border transition-all flex items-center justify-center ${!isDark ? 'bg-red-50 border-red-100 text-red-500 hover:bg-red-100 shadow-sm' : 'bg-transparent border-red-500/30 text-red-400 hover:bg-red-500/10'}`} title={t.settings.logout}>
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* --- KPI CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <GlassCard className={`relative overflow-hidden group ${cardLightStyle}`}>
            <div className="absolute right-[-10px] top-[-10px] opacity-10 rotate-12"><TrendingUp size={100} /></div>
            <div className="flex justify-between items-center relative z-10">
              <div><p className={`text-sm font-medium mb-1 ${subTextLightStyle}`}>{t.summary.income}</p><h2 className="text-3xl font-bold text-emerald-500 tracking-tight">{formatCurrency(summary.income, currency)}</h2></div>
              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500"><TrendingUp size={24} /></div>
            </div>
          </GlassCard>
          <GlassCard className={`relative overflow-hidden group ${cardLightStyle}`}>
            <div className="absolute right-[-10px] top-[-10px] opacity-10 rotate-12"><Wallet size={100} /></div>
            <div className="flex justify-between items-center relative z-10">
              <div><p className={`text-sm font-medium mb-1 ${subTextLightStyle}`}>{t.summary.expense}</p><h2 className="text-3xl font-bold text-red-500 tracking-tight">{formatCurrency(summary.expense, currency)}</h2></div>
              <div className="p-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500"><Wallet size={24} /></div>
            </div>
          </GlassCard>
          <GlassCard className={`relative overflow-hidden group ${cardLightStyle}`}>
            <div className="absolute right-[-10px] top-[-10px] opacity-10 rotate-12"><PiggyBank size={100} /></div>
            <div className="flex justify-between items-center relative z-10">
              <div><p className={`text-sm font-medium mb-1 ${subTextLightStyle}`}>{t.summary.total}</p><h2 className={`text-3xl font-bold tracking-tight ${summary.total >= 0 ? 'text-aurora-cyan' : 'text-red-500'}`}>{formatCurrency(summary.total, currency)}</h2></div>
              <div className={`p-3 rounded-2xl border ${summary.total >= 0 ? 'bg-aurora-cyan/10 border-aurora-cyan/20 text-aurora-cyan' : 'bg-red-500/10 border-red-500/20 text-red-500'}`}><PiggyBank size={24} /></div>
            </div>
          </GlassCard>
        </div>

        {/* --- VAULTS SECTION --- */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className={`text-xl font-bold flex items-center gap-2 ${textLightStyle}`}><Target size={24} className="text-aurora-purple" /> {t.vaults.title}</h3>
            <button onClick={() => setIsVaultModalOpen(true)} className={`text-sm py-1.5 px-3 rounded-xl border transition-all flex items-center gap-1 ${!isDark ? 'bg-white border-gray-200 shadow-sm text-gray-700 hover:bg-gray-50' : 'bg-transparent border-white/10 text-white hover:bg-white/5'}`}>
              <Plus size={16} /> {t.vaults.newVault}
            </button>
          </div>
          
          {vaults.length === 0 ? (
            <GlassCard className={`text-center py-8 border-dashed bg-transparent ${!isDark ? 'border-gray-300' : 'border-white/10'}`}>
              <p className="text-gray-400">{t.vaults.empty}</p>
            </GlassCard>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {vaults.map(v => {
                const percent = Math.min((v.currentAmount / v.targetAmount) * 100, 100);
                return (
                  <GlassCard key={v._id} className={`flex flex-col gap-3 group relative overflow-hidden ${cardLightStyle}`}>
                    <button onClick={() => handleDeleteVault(v._id)} className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-500 transition-opacity" title={t.vaults.deleteTip}><Trash2 size={16}/></button>
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full shadow-lg" style={{ backgroundColor: v.color }} />
                      <h4 className={`font-bold ${textLightStyle}`}>{v.name}</h4>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-gray-400">{formatCurrency(v.currentAmount, currency)}</span>
                        <span className="text-gray-500">{formatCurrency(v.targetAmount, currency)}</span>
                      </div>
                      <div className={`w-full h-2 rounded-full overflow-hidden ${!isDark ? 'bg-gray-200' : 'bg-black/40'}`}>
                        <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${percent}%`, backgroundColor: v.color }} />
                      </div>
                      <p className="text-right text-[10px] mt-1 text-gray-500">{percent.toFixed(0)}% {t.vaults.completed}</p>
                    </div>
                    <button onClick={() => setVaultToAddMoney(v._id)} className={`w-full mt-2 py-1.5 text-sm rounded-lg border transition-all flex justify-center items-center gap-1 ${!isDark ? 'bg-white border-gray-200 hover:bg-gray-50 text-gray-700' : 'bg-transparent border-white/10 hover:bg-white/5 text-gray-300'}`}>
                      <Plus size={14} /> {t.vaults.addMoney}
                    </button>
                  </GlassCard>
                );
              })}
            </div>
          )}
        </div>

        {/* --- CHARTS & TRANSACTIONS SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            {preferences.showExpenseChart && <CategoryChart transactions={transactions} lang={lang} isDark={isDark} type="expense" showPercentages={preferences.showChartPercentages} currency={currency} />}
            {preferences.showIncomeChart && <CategoryChart transactions={transactions} lang={lang} isDark={isDark} type="income" showPercentages={preferences.showChartPercentages} currency={currency} />}
            {!preferences.showExpenseChart && !preferences.showIncomeChart && (
               <GlassCard className={`text-center py-8 border-dashed bg-transparent ${!isDark ? 'border-gray-300' : 'border-white/10'}`}><p className="text-gray-500 text-sm">Gráficos ocultos.</p></GlassCard>
            )}
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className={`text-xl font-bold ${textLightStyle}`}>{t.list.title}</h3>
              <span className={`text-xs font-medium px-2 py-1 rounded-md border ${!isDark ? 'bg-gray-100 text-gray-600 border-gray-200' : 'bg-white/5 text-gray-400 border-white/10'}`}>{transactions.length} {t.list.records}</span>
            </div>
            <div className="space-y-3">
              {transactions.length === 0 ? (
                <GlassCard className={`text-center py-12 border-dashed bg-transparent ${!isDark ? 'border-gray-300' : 'border-white/10'}`}><div className="flex flex-col items-center gap-3"><div className={`p-4 rounded-full ${!isDark ? 'bg-gray-200 text-gray-500' : 'bg-white/5 text-gray-500'}`}><Plus size={32} /></div><p className="text-gray-400">{t.list.empty}</p></div></GlassCard>
              ) : (
                transactions.map((t) => (
                  <GlassCard key={t._id} className={`flex items-center justify-between p-4 group transition-all ${!isDark ? 'bg-white border-gray-100 shadow-sm hover:shadow-md hover:bg-white' : 'hover:bg-white/10 border-white/5 hover:border-white/20'}`}>
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className={`p-3 rounded-2xl ${t.type === 'income' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>{t.type === 'income' ? <TrendingUp size={20} /> : <Wallet size={20} />}</div>
                      <div className="flex flex-col">
                        <p className={`font-bold text-base md:text-lg truncate max-w-[120px] md:max-w-xs ${textLightStyle}`}>{t.title}</p>
                        <div className="flex flex-col md:flex-row md:items-center gap-0 md:gap-2 text-xs text-gray-400">
                          <span className={`px-1.5 py-0.5 rounded w-fit ${!isDark ? 'bg-gray-100 text-gray-500' : 'bg-white/5 text-gray-300'}`}>{(translations[lang] as any).categories?.[t.category] || t.category}</span>
                          <span className="hidden md:inline">•</span><span>{formatDate(t.date)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 md:gap-4">
                      <span className={`font-bold text-base md:text-lg ${t.type === 'income' ? 'text-emerald-500' : 'text-red-500'}`}>{t.type === 'expense' && '- '}{formatCurrency(t.amount, currency)}</span>
                      <button onClick={() => { setTransactionToEdit(t); setIsModalOpen(true); }} className={`p-2 rounded-lg transition-colors md:opacity-0 md:group-hover:opacity-100 ${!isDark ? 'text-gray-400 hover:text-aurora-cyan hover:bg-blue-50' : 'text-gray-500 hover:text-aurora-cyan hover:bg-aurora-cyan/10'}`}><Pencil size={18} /></button>
                      <button onClick={() => handleDelete(t._id)} className={`p-2 rounded-lg transition-colors md:opacity-0 md:group-hover:opacity-100 ${!isDark ? 'text-gray-400 hover:text-red-500 hover:bg-red-50' : 'text-gray-500 hover:text-red-400 hover:bg-red-500/10'}`}><Trash2 size={18} /></button>
                    </div>
                  </GlassCard>
                ))
              )}
            </div>
          </div>
        </div>

        {/* --- MODALS --- */}
        <NewTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSuccess={fetchData} transactionToEdit={transactionToEdit} lang={lang} />
        <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} onLogout={handleLogout} currentLang={lang} setLang={setLang} isDark={isDark} setIsDark={setIsDark} preferences={preferences} setPreferences={setPreferences} />
        <NewVaultModal isOpen={isVaultModalOpen} onClose={() => setIsVaultModalOpen(false)} onSuccess={fetchData} lang={lang} />
        <VaultAddMoneyModal isOpen={!!vaultToAddMoney} onClose={() => setVaultToAddMoney(null)} onSuccess={fetchData} vaultId={vaultToAddMoney} lang={lang} />
        
        {/* --- FOOTER CREDITS --- */}
        <footer className="w-full text-center pt-12 pb-4 text-sm text-gray-500 border-t border-white/5 mt-8">
          {(translations[lang] as any).landing.credits} <a href="https://github.com/dizodias" target="_blank" rel="noopener noreferrer" className="text-aurora-cyan hover:text-aurora-purple transition-colors font-medium">dizodias</a>
        </footer>
      </div>
    </div>
  );
};