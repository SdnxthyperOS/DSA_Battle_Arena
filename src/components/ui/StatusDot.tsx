import React from 'react';
import { SolveStatus } from '../../types';

interface StatusDotProps {
  status: SolveStatus;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
  onClick?: () => void;
}

export const StatusDot: React.FC<StatusDotProps> = ({
  status,
  size = 'md',
  showLabel = false,
  className = '',
  onClick,
}) => {
  const getSizeClass = () => {
    switch (size) {
      case 'sm':
        return 'w-2.5 h-2.5';
      case 'lg':
        return 'w-4 h-4';
      default:
        return 'w-3 h-3';
    }
  };

  const getStatusStyles = () => {
    switch (status) {
      case 'Solved':
        return 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] ring-2 ring-emerald-500/20';
      case 'Attempted':
        return 'bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)] ring-2 ring-amber-400/20';
      case 'Revisit':
        return 'bg-rose-500 shadow-[0_0_8px_rgba(239,68,68,0.8)] ring-2 ring-rose-500/20';
      default:
        return 'bg-slate-700 ring-1 ring-slate-600';
    }
  };

  const getStatusEmoji = () => {
    switch (status) {
      case 'Solved':
        return '🟢';
      case 'Attempted':
        return '🟡';
      case 'Revisit':
        return '🔴';
      default:
        return '⚪';
    }
  };

  return (
    <span
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 ${onClick ? 'cursor-pointer hover:scale-110 transition-transform' : ''} ${className}`}
      title={status}
    >
      <span className={`inline-block rounded-full ${getSizeClass()} ${getStatusStyles()} transition-all duration-200`} />
      {showLabel && (
        <span className="text-xs font-medium text-slate-300 flex items-center gap-1">
          <span>{getStatusEmoji()}</span>
          <span>{status}</span>
        </span>
      )}
    </span>
  );
};
