import React from 'react';

export const LiquidBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-aurora-bg">
      {/* Blob 1: Roxo (Topo Esquerda) */}
      <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] 
                      bg-aurora-purple/40 rounded-full mix-blend-screen 
                      filter blur-[100px] opacity-70 animate-blob" />
      
      {/* Blob 2: Ciano (Topo Direita) */}
      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] 
                      bg-aurora-cyan/40 rounded-full mix-blend-screen 
                      filter blur-[100px] opacity-60 animate-blob animation-delay-2000" />
      
      {/* Blob 3: Rosa (Baixo Centro) */}
      <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] 
                      bg-aurora-pink/30 rounded-full mix-blend-screen 
                      filter blur-[120px] opacity-50 animate-blob animation-delay-4000" />
      
      {/* Overlay de Ruído (Opcional, dá textura de 'filme') */}
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none" />
    </div>
  );
};