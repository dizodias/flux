import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Wallet, TrendingUp, Shield, Zap, ArrowRight, Globe } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { translations } from '../utils/translations';

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const [lang, setLang] = useState<'pt'|'en'>(() => (localStorage.getItem('flux_lang') as 'pt'|'en') || 'en');
  
  const t = translations[lang].landing;

  const toggleLang = () => {
    const newLang = lang === 'en' ? 'pt' : 'en';
    setLang(newLang);
    localStorage.setItem('flux_lang', newLang);
  };

  const features = [
    { icon: <TrendingUp className="text-aurora-cyan w-8 h-8" />, title: t.feat1Title, description: t.feat1Desc },
    { icon: <Shield className="text-aurora-purple w-8 h-8" />, title: t.feat2Title, description: t.feat2Desc },
    { icon: <Zap className="text-pink-500 w-8 h-8" />, title: t.feat3Title, description: t.feat3Desc }
  ];

  return (
    <div className="min-h-screen relative z-10 flex flex-col">
      <header className="p-6 flex justify-between items-center max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-white/5 border border-white/10 shadow-neon">
            <Wallet className="text-aurora-cyan w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-white tracking-wide">Flux Finance</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={toggleLang} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
            <Globe size={16} /> <span className="text-sm font-medium uppercase">{lang}</span>
          </button>
          <Button variant="outline" onClick={() => navigate('/auth')} className="border-white/10 text-white hover:bg-white/5 hidden sm:flex">
            {t.login}
          </Button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto mt-10 md:mt-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-aurora-cyan text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-aurora-cyan animate-pulse" /> {t.badge}
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-6 tracking-tight leading-tight">
            {t.title1} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-aurora-cyan to-aurora-purple">{t.title2}</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">{t.sub}</p>
          <Button onClick={() => navigate('/auth')} className="w-full sm:w-auto px-8 py-4 text-lg group">
            {t.start} <ArrowRight className="w-5 h-5 ml-2 inline-block group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-24 pb-12">
          {features.map((f, idx) => (
            <GlassCard key={idx} className="text-left bg-gray-900/40 border-t-white/10 hover:bg-gray-900/60 transition-colors border-white/5">
              <div className="p-3 rounded-2xl bg-white/5 w-fit mb-4 border border-white/5">{f.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{f.description}</p>
            </GlassCard>
          ))}
        </motion.div>
      </main>

      <footer className="w-full text-center py-6 text-sm text-gray-500 mt-auto border-t border-white/5 bg-black/20">
        {t.credits} <a href="https://github.com/dizodias" target="_blank" rel="noopener noreferrer" className="text-aurora-cyan hover:text-aurora-purple transition-colors font-medium">dizodias</a>
      </footer>
    </div>
  );
};