import React from 'react';
import { Difficulty } from '../../types';

interface DifficultyBadgeProps {
  difficulty: Difficulty;
  points?: number;
  className?: string;
}

export const DifficultyBadge: React.FC<DifficultyBadgeProps> = ({ difficulty, points, className = '' }) => {
  const getStyles = () => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20';
      case 'Hard':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30 hover:bg-rose-500/20 shadow-sm shadow-rose-950';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border backdrop-blur-sm transition-colors ${getStyles()} ${className}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          difficulty === 'Easy'
            ? 'bg-emerald-400'
            : difficulty === 'Medium'
            ? 'bg-amber-400'
            : 'bg-rose-400'
        }`}
      />
      {difficulty}
      {points !== undefined && (
        <span className="opacity-80 font-mono text-[10px]">+{points}pts</span>
      )}
    </span>
  );
};
