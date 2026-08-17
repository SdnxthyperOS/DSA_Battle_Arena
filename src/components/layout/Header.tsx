import React, { useState } from 'react';
import { Player, PlayerId } from '../../types';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { formatTimeRemaining, formatWeekRangeDisplay } from '../../lib/dateUtils';
import { Zap, ChevronDown, Check, Calendar, Sparkles } from 'lucide-react';
import { triggerVictoryConfetti } from '../ui/ConfettiTrigger';

interface HeaderProps {
  players: Player[];
  activePlayer: Player;
  onSelectPlayer: (id: PlayerId) => void;
  onOpenLogModal: () => void;
  currentWeek: { start: Date; end: Date; weekNumber: number; year: number };
  weekStartDay: 1 | 0;
  isSupabaseConnected?: boolean;
  isLoading?: boolean;
  currentUser?: { id: string; email?: string; playerId?: PlayerId } | null;
  onOpenAuthModal?: () => void;
  onSignOut?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  players,
  activePlayer,
  onSelectPlayer,
  onOpenLogModal,
  currentWeek,
  weekStartDay,
  isSupabaseConnected = false,
  isLoading = false,
  currentUser = null,
  onOpenAuthModal,
  onSignOut,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const timeRemaining = formatTimeRemaining(new Date(), weekStartDay);

  const handlePlayerChange = (id: PlayerId) => {
    onSelectPlayer(id);
    setDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-20 w-full bg-[#080B11]/90 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-6 py-3 flex items-center justify-between">
      {/* Mobile / Left title & Week badge */}
      <div className="flex items-center gap-3">
        <div className="lg:hidden flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-base shadow-glow-cyan">
            🧠
          </div>
          <span className="font-extrabold text-sm tracking-wide text-cyan-400">DSA ARENA</span>
        </div>

        {/* Season Pill */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 shadow-inner">
          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-bold text-white font-mono">Week {currentWeek.weekNumber}</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400">{formatWeekRangeDisplay(currentWeek.start, currentWeek.end)}</span>
          <span className="text-slate-500">•</span>
          <span className="font-mono text-cyan-400 font-semibold">{timeRemaining} left</span>
        </div>

        {/* Cloud Sync Status Indicator */}
        <div
          className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-mono font-semibold border ${
            isLoading
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-300 animate-pulse'
              : isSupabaseConnected
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-slate-800/80 border-slate-700 text-slate-400'
          }`}
          title={
            isLoading
              ? 'Syncing with Supabase Cloud Database...'
              : isSupabaseConnected
              ? 'Realtime Supabase Cloud Synchronized'
              : 'Operating with Local Engine (Supabase ready)'
          }
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isLoading
                ? 'bg-amber-400 animate-ping'
                : isSupabaseConnected
                ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                : 'bg-slate-500'
            }`}
          />
          <span>{isLoading ? 'SYNCING...' : isSupabaseConnected ? 'CLOUD LIVE' : 'LOCAL ENGINE'}</span>
        </div>
      </div>

      {/* Right Controls: Active Player Dropdown + Quick Log CTA */}
      <div className="flex items-center gap-3">
        {/* Celebration / Confetti test button */}
        <button
          onClick={() => triggerVictoryConfetti()}
          className="hidden md:flex p-2 rounded-xl text-slate-400 hover:text-amber-400 hover:bg-slate-800/60 transition-colors"
          title="Trigger Arena Celebration"
        >
          <Sparkles className="w-4 h-4" />
        </button>

        {/* Active Player / Authenticated User Control */}
        {currentUser ? (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-white transition-all shadow-sm"
            >
              <PlayerAvatar player={activePlayer} size="xs" showRing={false} />
              <div className="flex flex-col text-left">
                <span className="leading-tight font-bold">{activePlayer.name}</span>
                <span className="text-[9px] text-emerald-400 font-mono leading-tight">● Authenticated</span>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-56 rounded-2xl glass-panel border border-slate-700/80 shadow-2xl p-2 z-40 animate-scale-up">
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-slate-400 font-bold tracking-wider">
                    Signed in as {currentUser.email || activePlayer.name}
                  </div>
                  <div className="space-y-1">
                    {players.map((p) => {
                      const isSelected = p.id === activePlayer.id;
                      return (
                        <button
                          key={p.id}
                          onClick={() => handlePlayerChange(p.id)}
                          className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition-colors ${
                            isSelected
                              ? 'bg-cyan-500/20 text-cyan-200 font-bold border border-cyan-500/30'
                              : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <PlayerAvatar player={p} size="xs" />
                            <div className="text-left">
                              <div className="font-bold">{p.name}</div>
                              <div className="text-[10px] text-slate-400">{p.role}</div>
                            </div>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-cyan-400" />}
                        </button>
                      );
                    })}
                  </div>

                  {onSignOut && (
                    <div className="pt-2 mt-2 border-t border-slate-800">
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          onSignOut();
                        }}
                        className="w-full py-1.5 px-3 rounded-lg text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors text-left flex items-center justify-between"
                      >
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        ) : (
          <button
            onClick={onOpenAuthModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 transition-all shadow-sm cursor-pointer"
          >
            <span>Sign In / Claim</span>
          </button>
        )}

        {/* Quick Log Solve CTA */}
        <button
          onClick={onOpenLogModal}
          className="flex items-center gap-1.5 py-1.5 px-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-glow-green hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all duration-150"
        >
          <Zap className="w-3.5 h-3.5 fill-slate-950" />
          <span className="hidden xs:inline font-black">Log Solve</span>
        </button>
      </div>
    </header>
  );
};
