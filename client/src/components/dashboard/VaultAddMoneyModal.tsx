import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import api from '../../services/api';
import { translations } from '../../utils/translations';

interface VaultAddMoneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  vaultId: string | null;
  lang: 'pt' | 'en';
}

export const VaultAddMoneyModal: React.FC<VaultAddMoneyModalProps> = ({ isOpen, onClose, onSuccess, vaultId, lang }) => {
  const t = translations[lang].vaults;
  const [isLoading, setIsLoading] = useState(false);
  const [amount, setAmount] = useState('');

  if (!isOpen || !vaultId) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await api.put(`/vaults/${vaultId}/add`, { amount: Number(amount) });
      setAmount('');
      onSuccess();
      onClose();
    } catch (error) {
      alert('Error adding money');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} className="relative z-10 w-full max-w-sm">
        <GlassCard className="border-t-white/30 bg-gray-900/95">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white">{t.addMoneyTitle}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={24} /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label={t.amountToAdd} type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} required />
            <Button type="submit" isLoading={isLoading} className="w-full mt-4">{t.save}</Button>
          </form>
        </GlassCard>
      </motion.div>
    </div>
  );
};