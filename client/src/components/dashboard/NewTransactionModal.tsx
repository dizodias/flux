import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpCircle, ArrowDownCircle, Calendar, RefreshCw, Tag } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import api from '../../services/api';
import { translations } from '../../utils/translations';

// --- Interfaces ---

interface Transaction {
  _id: string;
  title: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  isRecurring?: boolean;
  recurrenceInterval?: string;
  costType?: string;
}

interface NewTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  transactionToEdit?: Transaction | null;
  lang: 'pt' | 'en';
}

// --- Component ---

export const NewTransactionModal: React.FC<NewTransactionModalProps> = ({ 
  isOpen, onClose, onSuccess, transactionToEdit, lang 
}) => {
  const t = translations[lang].modal;
  const catsT = (translations[lang] as any).categories;
  const today = new Date().toISOString().split('T')[0];

  const [isLoading, setIsLoading] = useState(false);
  
  // Separated Categories State
  const [incomeCategories, setIncomeCategories] = useState<string[]>([]);
  const [expenseCategories, setExpenseCategories] = useState<string[]>([]);
  
  // Form States
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(today);
  const [category, setCategory] = useState('');
  const [newCategoryName, setNewCategoryName] = useState('');
  
  // Advanced States
  const [isRecurring, setIsRecurring] = useState(false);
  const [interval, setInterval] = useState('monthly');
  const [costType, setCostType] = useState('fixed');

  // Computed variable for the active category list based on type
  const currentCategories = type === 'income' ? incomeCategories : expenseCategories;

  // --- Effects ---

  useEffect(() => {
    if (isOpen) {
      fetchUserCategories();
      
      if (transactionToEdit) {
        setType(transactionToEdit.type);
        setTitle(transactionToEdit.title);
        setAmount(String(transactionToEdit.amount));
        setCategory(transactionToEdit.category);
        setDate(new Date(transactionToEdit.date).toISOString().split('T')[0]);
        setIsRecurring(transactionToEdit.isRecurring || false);
        setInterval(transactionToEdit.recurrenceInterval || 'monthly');
        setCostType(transactionToEdit.costType || 'fixed');
      } else {
        setType('expense'); // Default to expense (more common)
        setTitle('');
        setAmount('');
        setCategory('');
        setNewCategoryName('');
        setDate(today);
        setIsRecurring(false);
        setInterval('monthly');
        setCostType('fixed');
      }
    }
  }, [isOpen, transactionToEdit]);

  // --- API Handlers ---

  const fetchUserCategories = async () => {
    try {
      const res = await api.get('/auth/profile');
      setIncomeCategories(res.data.data.incomeCategories || []);
      setExpenseCategories(res.data.data.expenseCategories || []);
    } catch (error) {
      console.error('Failed to load categories');
    }
  };

  const handleCreateCategory = async () => {
    if (!newCategoryName.trim()) return;
    try {
      const newCat = newCategoryName.trim();
      let payload = {};

      if (type === 'income') {
        const updated = [...incomeCategories, newCat];
        payload = { incomeCategories: updated };
        setIncomeCategories(updated);
      } else {
        const updated = [...expenseCategories, newCat];
        payload = { expenseCategories: updated };
        setExpenseCategories(updated);
      }

      await api.put('/auth/profile', payload);
      setCategory(newCat);
      setNewCategoryName('');
    } catch (error) {
      alert('Error creating category');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const finalCategory = category === 'NEW' ? newCategoryName : category;
      if (category === 'NEW' && newCategoryName) {
        await handleCreateCategory();
      }

      const payload = {
        title, amount: Number(amount), category: finalCategory, date, type, isRecurring,
        ...(isRecurring && { recurrenceInterval: interval }),
        ...(type === 'expense' && { costType })
      };

      if (transactionToEdit) await api.put(`/transactions/${transactionToEdit._id}`, payload);
      else await api.post('/transactions', payload);
      
      onSuccess();
      onClose();
    } catch (error) {
      alert('Error saving transaction');
    } finally {
      setIsLoading(false);
    }
  };

  // --- UI Helpers ---

  const handleTypeSwitch = (newType: 'income' | 'expense') => {
    if (type !== newType) {
      setType(newType);
      setCategory(''); // Reset category to avoid invalid selection on switch
      setNewCategoryName('');
    }
  };

  if (!isOpen) return null;

  const inputClass = "w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-aurora-purple/50 focus:bg-white/5 transition-all text-sm appearance-none [&>option]:bg-gray-900";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} className="relative z-10 w-full max-w-md max-h-[90vh] overflow-y-auto custom-scrollbar">
        <GlassCard className="border-t-white/30 bg-gray-900/95">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white">{transactionToEdit ? t.editTitle : t.newTitle}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={24} /></button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* --- Type Selector --- */}
            <div className="grid grid-cols-2 gap-4">
              <button 
                type="button" 
                onClick={() => handleTypeSwitch('income')} 
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${type === 'income' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-black/20 border-transparent text-gray-400 hover:bg-white/5'}`}
              >
                <ArrowUpCircle size={20} /> {t.income}
              </button>
              <button 
                type="button" 
                onClick={() => handleTypeSwitch('expense')} 
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${type === 'expense' ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-black/20 border-transparent text-gray-400 hover:bg-white/5'}`}
              >
                <ArrowDownCircle size={20} /> {t.expense}
              </button>
            </div>

            {/* --- Basic Info --- */}
            <div className="space-y-4">
              <Input placeholder={t.descPlace} label={t.desc} value={title} onChange={e => setTitle(e.target.value)} required />
              
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="0.00" label={t.amount} type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} required />
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-400 font-medium ml-1">{t.date}</label>
                  <div className="relative">
                    <input type="date" className={inputClass} value={date} onChange={e => setDate(e.target.value)} style={{ colorScheme: 'dark' }} required />
                    <Calendar className="absolute right-3 top-3 text-gray-500 pointer-events-none" size={18} />
                  </div>
                </div>
              </div>

              {/* Dynamic Category Selector (Filtered by Type) */}
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400 font-medium ml-1">{t.cat}</label>
                <div className="relative">
                  <select className={inputClass} value={category} onChange={e => setCategory(e.target.value)} required>
                    <option value="" disabled className="text-gray-500">{t.catPlace}</option>
                    
                    {currentCategories.map(c => (
                      <option key={c} value={c} className="text-white">
                        {catsT?.[c] || c}
                      </option>
                    ))}
                    
                    <option value="NEW" className="text-aurora-cyan font-bold">{t.newCategory}</option>
                  </select>
                  <Tag className="absolute right-3 top-3 text-gray-500 pointer-events-none" size={18} />
                </div>
              </div>

              {/* New Category Input */}
              <AnimatePresence>
                {category === 'NEW' && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                    <Input placeholder={t.newCategoryPlace} value={newCategoryName} onChange={e => setNewCategoryName(e.target.value)} required />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <hr className="border-white/10" />

            {/* --- Advanced Features --- */}
            <div className="space-y-4 bg-white/5 p-4 rounded-xl border border-white/5">
              {type === 'expense' && (
                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-300 font-medium">{t.costType}</label>
                  <div className="flex bg-black/30 p-1 rounded-lg">
                    <button type="button" onClick={() => setCostType('fixed')} className={`px-3 py-1 text-xs rounded-md transition-all ${costType === 'fixed' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}>{t.fixed}</button>
                    <button type="button" onClick={() => setCostType('variable')} className={`px-3 py-1 text-xs rounded-md transition-all ${costType === 'variable' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}>{t.variable}</button>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <label className="text-sm text-gray-300 font-medium flex items-center gap-2">
                  <RefreshCw size={16} className={isRecurring ? 'text-aurora-cyan animate-spin-slow' : 'text-gray-500'} />
                  {t.isRecurring}
                </label>
                <button type="button" onClick={() => setIsRecurring(!isRecurring)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isRecurring ? 'bg-aurora-cyan' : 'bg-gray-600'}`}>
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isRecurring ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>

              <AnimatePresence>
                {isRecurring && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="pt-2">
                    <select className={inputClass} value={interval} onChange={e => setInterval(e.target.value)}>
                      <option value="daily">{t.daily}</option>
                      <option value="weekly">{t.weekly}</option>
                      <option value="biweekly">{t.biweekly}</option>
                      <option value="monthly">{t.monthly}</option>
                      <option value="yearly">{t.yearly}</option>
                    </select>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button type="submit" isLoading={isLoading} className="w-full mt-2">
              {transactionToEdit ? t.saveEdit : t.save}
            </Button>
          </form>
        </GlassCard>
      </motion.div>
    </div>
  );
};