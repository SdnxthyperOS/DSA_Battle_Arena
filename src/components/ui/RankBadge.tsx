import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

interface RankBadgeProps {
  rank: number;
  rankChange?: number;
  size?: 'sm' | 'md' | 'lg';
  showChange?: boolean;
}

export const RankBadge: React.FC<RankBadgeProps> = ({
  rank,
  rankChange = 0,
  size = 'md',
  showChange = true,
}) => {
  const getRankData = () => {
    switch (rank) {
      case 1:
        return {
          emoji: '🥇',
          label: '1st',
          badgeClass: 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-yellow-400 border-amber-500/50 shadow-glow-gold',
          glow: 'text-glow-gold',
        };
      case 2:
        return {
          emoji: '🥈',
          label: '2nd',
          badgeClass: 'bg-gradient-to-r from-slate-400/20 to-slate-300/20 text-slate-200 border-slate-400/50 shadow-[0_0_15px_rgba(148,163,184,0.3)]',
          glow: '',
        };
      case 3:
        return {
          emoji: '🥉',
          label: '3rd',
          badgeClass: 'bg-gradient-to-r from-amber-700/20 to-amber-600/20 text-amber-500 border-amber-700/50 shadow-[0_0_15px_rgba(180,83,9,0.3)]',
          glow: '',
        };
      default:
        return {
          emoji: '4️⃣',
          label: `${rank}th`,
          badgeClass: 'bg-slate-800/60 text-slate-400 border-slate-700/60',
          glow: '',
        };
    }
  };

  const rankData = getRankData();

  const renderRankChange = () => {
    if (!showChange) return null;
    if (rankChange > 0) {
      return (
        <span className="inline-flex items-center text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
          <ArrowUp className="w-3 h-3 mr-0.5" />
          +{rankChange}
        </span>
      );
    }
    if (rankChange < 0) {
      return (
        <span className="inline-flex items-center text-[11px] font-bold text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">
          <ArrowDown className="w-3 h-3 mr-0.5" />
          {rankChange}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center text-[11px] font-medium text-slate-500 bg-slate-800/40 px-1.5 py-0.5 rounded">
        <Minus className="w-3 h-3" />
      </span>
    );
  };

  return (
    <div className="inline-flex items-center gap-1.5">
      <div
        className={`inline-flex items-center justify-center font-bold border rounded-lg transition-all ${rankData.badgeClass} ${
          size === 'lg'
            ? 'w-10 h-10 text-lg'
            : size === 'sm'
            ? 'w-6 h-6 text-xs'
            : 'w-8 h-8 text-sm'
        }`}
      >
        <span>{rankData.emoji}</span>
      </div>
      {renderRankChange()}
    </div>
  );
};
