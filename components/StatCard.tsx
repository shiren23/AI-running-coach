
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon: string;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, unit, icon, color }) => {
  return (
    <div className="glass-card p-4 rounded-2xl flex items-center space-x-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color} bg-opacity-20 text-xl`}>
        <i className={`fas ${icon} ${color.replace('bg-', 'text-')}`}></i>
      </div>
      <div>
        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold">
          {value}
          {unit && <span className="text-sm font-normal text-slate-500 ml-1">{unit}</span>}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
