
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { RunData } from '../types';

interface ChartProps {
  data: RunData[];
}

export const RunTrendChart: React.FC<ChartProps> = ({ data }) => {
  const chartData = data.slice().reverse().map(r => ({
    date: new Date(r.date).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
    distance: r.distance,
    hr: r.avgHeartRate
  }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorDist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
          />
          <Area type="monotone" dataKey="distance" stroke="#38bdf8" fillOpacity={1} fill="url(#colorDist)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const HeartRateZones: React.FC<{ avg: number }> = ({ avg }) => {
  const data = [
    { name: 'Zone 1', value: 10, color: '#94a3b8' },
    { name: 'Zone 2', value: 20, color: '#10b981' },
    { name: 'Zone 3', value: 35, color: '#f59e0b' },
    { name: 'Zone 4', value: 25, color: '#f43f5e' },
    { name: 'Zone 5', value: 10, color: '#881337' },
  ];

  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical">
          <XAxis type="number" hide />
          <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} width={60} />
          <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ display: 'none' }} />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
