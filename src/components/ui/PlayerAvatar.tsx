import React from 'react';
import { Player } from '../../types';
import { Camera } from 'lucide-react';

interface PlayerAvatarProps {
  player: Player;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showRing?: boolean;
  className?: string;
  editable?: boolean;
  onEditClick?: () => void;
}

export function getPlayerInitials(name: string): string {
  if (!name) return '?';
  const trimmed = name.trim().toUpperCase();
  if (trimmed === 'SD' || trimmed === 'AI') return trimmed;
  if (trimmed.length <= 2) return trimmed;
  // DEV -> D, PRITHI -> P, SAGGY -> S
  return trimmed[0];
}

export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({
  player,
  size = 'md',
  showRing = true,
  className = '',
  editable = false,
  onEditClick,
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'xs':
        return 'w-6 h-6 text-[10px]';
      case 'sm':
        return 'w-8 h-8 text-xs';
      case 'lg':
        return 'w-14 h-14 text-base';
      case 'xl':
        return 'w-20 h-20 text-xl';
      default:
        return 'w-10 h-10 text-sm';
    }
  };

  const getPlayerBorderColor = () => {
    switch (player.id) {
      case 'dev':
        return 'ring-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.5)]';
      case 'prithi':
        return 'ring-pink-500 shadow-[0_0_12px_rgba(236,72,153,0.5)]';
      case 'saggy':
        return 'ring-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]';
      case 'sd':
        return 'ring-purple-500 shadow-[0_0_12px_rgba(139,92,246,0.5)]';
      default:
        return 'ring-slate-500';
    }
  };

  const getPlayerGradient = () => {
    switch (player.id) {
      case 'dev':
        return 'from-blue-600 via-blue-700 to-indigo-950 text-blue-100 border-blue-400/40';
      case 'prithi':
        return 'from-pink-600 via-pink-700 to-rose-950 text-pink-100 border-pink-400/40';
      case 'saggy':
        return 'from-emerald-600 via-emerald-700 to-teal-950 text-emerald-100 border-emerald-400/40';
      case 'sd':
        return 'from-purple-600 via-purple-700 to-violet-950 text-purple-100 border-purple-400/40';
      default:
        return 'from-slate-700 to-slate-900 text-white border-slate-600';
    }
  };

  const initials = getPlayerInitials(player.name);

  return (
    <div
      onClick={editable ? onEditClick : undefined}
      className={`group relative inline-block rounded-full flex-shrink-0 select-none ${
        showRing ? `ring-2 ${getPlayerBorderColor()}` : ''
      } ${editable ? 'cursor-pointer' : ''} ${className}`}
      title={editable ? `Change ${player.name}'s Profile Picture` : player.name}
    >
      {player.avatar ? (
        <img
          src={player.avatar}
          alt={player.name}
          className={`${getSizeStyles()} rounded-full object-cover bg-slate-900 border border-white/10`}
          onError={(e) => {
            // fallback if custom image fails to load
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      ) : null}

      {/* Generated Initial Avatar Badge */}
      <div
        className={`${getSizeStyles()} rounded-full flex items-center justify-center font-black font-mono tracking-tight bg-gradient-to-br border shadow-inner ${getPlayerGradient()} ${
          player.avatar ? 'hidden' : 'flex'
        }`}
      >
        <span>{initials}</span>
      </div>

      {/* Camera overlay on hover if editable */}
      {editable && (
        <div className="absolute inset-0 rounded-full bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white">
          <Camera className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-300" />
          <span className="text-[8px] font-mono uppercase tracking-wider text-cyan-200 mt-0.5 hidden sm:inline">
            Edit
          </span>
        </div>
      )}
    </div>
  );
};
