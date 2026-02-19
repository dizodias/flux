import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import api from '../../services/api';
import { translations } from '../../utils/translations';

interface NewVaultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  lang: 'pt' | 'en';
}

const PRESET_COLORS = ['#7c3aed', '#db2777', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

export const NewVaultModal: React.FC<NewVaultModalProps> = ({ isOpen, onClose, onSuccess, lang }) => {
  const t = translations[lang].vaults;
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [color, setColor] = useState(PRESET_COLORS[0]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await api.post('/vaults', { name, targetAmount: Number(targetAmount), color });
      setName(''); setTargetAmount(''); setColor(PRESET_COLORS[0]);
      onSuccess();
      onClose();
    } catch (error) {
      alert('Error creating vault');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} className="relative z-10 w-full max-w-md">
        <GlassCard className="border-t-white/30 bg-gray-900/95">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white">{t.newVaultTitle}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={24} /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label={t.vaultName} value={name} onChange={e => setName(e.target.value)} required />
            <Input label={t.targetAmount} type="number" step="0.01" value={targetAmount} onChange={e => setTargetAmount(e.target.value)} required />
            
            <div>
              <label className="text-xs text-gray-400 font-medium ml-1 block mb-2">{t.color}</label>
              <div className="flex gap-3">
                {PRESET_COLORS.map(c => (
                  <button key={c} type="button" onClick={() => setColor(c)} className="w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-110" style={{ backgroundColor: c }}>
                    {color === c && <Check size={16} className="text-white" />}
                  </button>
                ))}
              </div>
            </div>

            <Button type="submit" isLoading={isLoading} className="w-full mt-4">{t.save}</Button>
          </form>
        </GlassCard>
      </motion.div>
    </div>
  );
};