import React, { useState } from 'react';
import { LeaderboardEntry } from '../../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from 'recharts';
import { BarChart3 } from 'lucide-react';

interface WeeklyTrendChartProps {
  entries: LeaderboardEntry[];
}

export const WeeklyTrendChart: React.FC<WeeklyTrendChartProps> = ({ entries }) => {
  const [viewMode, setViewMode] = useState<'difficulty' | 'points'>('difficulty');

  const chartData = entries.map((entry) => ({
    name: entry.player.name,
    points: entry.points,
    Easy: entry.easyCount,
    Medium: entry.mediumCount,
    Hard: entry.hardCount,
    Total: entry.solvedCount,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 shadow-xl text-xs font-mono">
          <div className="font-bold text-white mb-1.5 border-b border-slate-800 pb-1">{label}</div>
          {payload.map((p: any, idx: number) => (
            <div key={idx} className="flex items-center justify-between gap-4 py-0.5" style={{ color: p.color }}>
              <span>{p.name}:</span>
              <span className="font-bold text-white">{p.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-5 rounded-2xl glass-panel border border-slate-800 flex flex-col justify-between">
      {/* Header with Switcher */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
              Competitive Distribution
            </h3>
            <p className="text-xs text-slate-400">Difficulty & points breakdown across players</p>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          <button
            onClick={() => setViewMode('difficulty')}
            className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
              viewMode === 'difficulty'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            By Difficulty
          </button>
          <button
            onClick={() => setViewMode('points')}
            className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
              viewMode === 'points'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            By Points
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {viewMode === 'difficulty' ? (
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="name" stroke="#64748B" tick={{ fill: '#94A3B8', fontSize: 12 }} />
              <YAxis stroke="#64748B" tick={{ fill: '#94A3B8', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }}
                formatter={(value) => <span className="text-slate-300 text-xs">{value}</span>}
              />
              <Bar dataKey="Easy" fill="#10B981" radius={[4, 4, 0, 0]} stackId="a" />
              <Bar dataKey="Medium" fill="#F59E0B" radius={[4, 4, 0, 0]} stackId="a" />
              <Bar dataKey="Hard" fill="#EF4444" radius={[4, 4, 0, 0]} stackId="a" />
            </BarChart>
          ) : (
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="name" stroke="#64748B" tick={{ fill: '#94A3B8', fontSize: 12 }} />
              <YAxis stroke="#64748B" tick={{ fill: '#94A3B8', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="points" fill="#3B82F6" radius={[6, 6, 0, 0]} name="Total Points" />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
