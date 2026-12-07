import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, type PieLabelRenderProps } from 'recharts';
import { PieChart as PieIcon, BarChart as BarIcon } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { translations } from '../../utils/translations';
import { formatCurrency } from '../../utils/format';

// --- Interfaces ---

interface Transaction {
  amount: number;
  type: 'income' | 'expense';
  category: string;
}

interface CategoryChartProps {
  transactions: Transaction[];
  lang: 'pt' | 'en';
  isDark: boolean;
  type: 'income' | 'expense';
  showPercentages: boolean;
  currency: string;
}

type ChartType = 'pie' | 'bar';

// --- Component ---

export const CategoryChart: React.FC<CategoryChartProps> = ({ 
  transactions, lang, isDark, type, showPercentages, currency 
}) => {
  const [chartType, setChartType] = useState<ChartType>('pie');
  const t = translations[lang];
  const catsT = (translations[lang].categories as Record<string, string>);

  // --- Data Processing ---

  const filteredTransactions = transactions.filter(t => t.type === type);

  const data = Object.values(filteredTransactions.reduce((acc, curr) => {
    const translatedCatName = catsT?.[curr.category] || curr.category;
    if (!acc[translatedCatName]) acc[translatedCatName] = { name: translatedCatName, value: 0 };
    acc[translatedCatName].value += curr.amount;
    return acc;
  }, {} as Record<string, { name: string; value: number }>));

  data.sort((a, b) => b.value - a.value);

  // --- Theme & Configuration ---

  const title = type === 'expense' ? t.charts.expensesTitle : t.charts.incomesTitle;
  const COLORS = type === 'expense' 
    ? ['#7c3aed', '#db2777', '#f43f5e', '#f97316', '#eab308'] 
    : ['#10b981', '#06b6d4', '#3b82f6', '#8b5cf6', '#14b8a6']; 
  
  const TEXT_COLOR = isDark ? '#FFF' : '#374151';
  const GRID_COLOR = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';

  // --- Helpers ---

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: PieLabelRenderProps) => {
    if (percent === undefined || midAngle === undefined || percent < 0.05) return null;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);
    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight="bold" className="drop-shadow-md">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  // --- Render ---

  if (data.length === 0) {
    return (
      <GlassCard className={`h-[400px] flex items-center justify-center ${!isDark ? 'bg-white border-gray-100 shadow-sm' : ''}`}>
        <p className={!isDark ? 'text-gray-500' : 'text-gray-400'}>{t.charts.empty}</p>
      </GlassCard>
    );
  }

  return (
    <GlassCard className={`h-[400px] flex flex-col ${!isDark ? 'bg-white border-gray-100 shadow-sm' : ''}`}>
      
      <div className="flex justify-between items-start mb-6">
        <h3 className={`text-xl font-bold ${!isDark ? 'text-gray-800' : 'text-white'}`}>{title}</h3>
        <div className={`flex p-1 rounded-lg ${!isDark ? 'bg-gray-100' : 'bg-white/10'}`}>
          <button onClick={() => setChartType('pie')} className={`p-1.5 rounded-md transition-all ${chartType === 'pie' ? (!isDark ? 'bg-white shadow-sm text-aurora-purple' : 'bg-white/20 text-white') : 'text-gray-400 hover:text-gray-500'}`}><PieIcon size={16} /></button>
          <button onClick={() => setChartType('bar')} className={`p-1.5 rounded-md transition-all ${chartType === 'bar' ? (!isDark ? 'bg-white shadow-sm text-aurora-purple' : 'bg-white/20 text-white') : 'text-gray-400 hover:text-gray-500'}`}><BarIcon size={16} /></button>
        </div>
      </div>
      
      <div className="flex-1 w-full min-h-0 relative" style={{ height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'pie' ? (
            <PieChart>
              <Pie
                data={data} cx="50%" cy="50%" innerRadius={showPercentages ? 40 : 60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none"
                labelLine={false} label={showPercentages ? renderCustomizedLabel : false}
              >
                {data.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="drop-shadow-lg" stroke={!isDark ? '#fff' : 'none'} strokeWidth={2}/>
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: isDark ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.95)', borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', backdropFilter: 'blur(10px)', color: isDark ? '#fff' : '#000'}}
                itemStyle={{ color: isDark ? '#fff' : '#374151' }}
                formatter={(value) => [formatCurrency(Number(value), currency), t.charts.value]} 
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" formatter={(value) => <span style={{ color: TEXT_COLOR }}>{value}</span>}/>
            </PieChart>
          ) : (
            <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={GRID_COLOR} />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={80} tick={{ fill: TEXT_COLOR, fontSize: 12 }} axisLine={false} tickLine={false}/>
              <Tooltip 
                cursor={{ fill: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
                contentStyle={{ backgroundColor: isDark ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.95)', borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)', borderRadius: '12px'}}
                itemStyle={{ color: isDark ? '#fff' : '#374151' }}
                formatter={(value) => [formatCurrency(Number(value), currency), t.charts.value]}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                {data.map((_entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};