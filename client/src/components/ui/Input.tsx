import React, { type InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <span className="text-sm text-gray-300 ml-1 font-medium">{label}</span>}
      <input
          className={`
          w-full px-4 py-3 rounded-xl outline-none transition-all duration-300
          bg-black/20 border border-white/10 text-white placeholder-gray-400
          focus:ring-0 
          focus:border-aurora-cyan 
          focus:shadow-[0_0_15px_rgba(6,182,212,0.3)]
          focus:bg-black/40
          
          hover:border-white/20
          ${error ? 'border-red-500 focus:border-red-500 shadow-none' : ''}
          ${className}
        `}
        {...props}
      />
      {error && <span className="text-xs text-red-400 ml-1">{error}</span>}
    </div>
  );
};