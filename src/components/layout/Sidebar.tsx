import React from 'react';
import {
  LayoutDashboard,
  Trophy,
  BookOpen,
  Code2,
  Users2,
  Flame,
  Award,
  Settings,
  Swords,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { Player } from '../../types';
import { PlayerAvatar } from '../ui/PlayerAvatar';

export type TabId =
  | 'dashboard'
  | 'leaderboard'
  | 'striver'
  | 'problems'
  | 'players'
  | 'pvp'
  | 'activity'
  | 'achievements'
  | 'settings';

interface SidebarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  activePlayer: Player;
  onOpenLogModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  activePlayer,
  onOpenLogModal,
}) => {
  const navItems = [
    { id: 'dashboard' as TabId, label: 'Dashboard', icon: LayoutDashboard, badge: 'Live' },
    { id: 'leaderboard' as TabId, label: 'Leaderboard', icon: Trophy },
    { id: 'striver' as TabId, label: 'Striver A2Z', icon: BookOpen, badge: '4-Way' },
    { id: 'problems' as TabId, label: 'Problems', icon: Code2 },
    { id: 'players' as TabId, label: 'Players', icon: Users2 },
    { id: 'pvp' as TabId, label: 'PvP Arena', icon: Swords, highlight: true },
    { id: 'activity' as TabId, label: 'Activity', icon: Flame },
    { id: 'achievements' as TabId, label: 'Achievements', icon: Award },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 bg-[#0A0E17]/95 border-r border-slate-800/80 backdrop-blur-xl z-30 select-none">
      {/* Brand Header */}
      <div className="p-5 pb-4 border-b border-slate-800/80 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-xl shadow-glow-cyan">
          🧠
        </div>
        <div>
          <h1 className="text-base font-black tracking-wider bg-gradient-to-r from-cyan-400 via-sky-200 to-indigo-400 bg-clip-text text-transparent">
            DSA BATTLE
          </h1>
          <p className="text-[11px] font-mono text-cyan-500/80 font-semibold tracking-widest uppercase">
            ARENA • 4-WAY
          </p>
        </div>
      </div>

      {/* Quick Action Button */}
      <div className="p-4 pb-2">
        <button
          onClick={onOpenLogModal}
          className="w-full group relative flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-glow-green hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all duration-200"
        >
          <Zap className="w-4 h-4 fill-slate-950 group-hover:rotate-12 transition-transform" />
          <span>Log a Solve</span>
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-mono font-bold text-slate-500 tracking-wider uppercase">
          Menu
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/15 to-blue-500/10 text-cyan-300 font-semibold border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-cyan-400' : item.highlight ? 'text-purple-400' : 'text-slate-400'
                  }`}
                />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        <div className="pt-4 px-3 pb-2 text-[10px] font-mono font-bold text-slate-500 tracking-wider uppercase">
          System
        </div>
        <button
          onClick={() => onSelectTab('settings')}
          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
            activeTab === 'settings'
              ? 'bg-gradient-to-r from-cyan-500/15 to-blue-500/10 text-cyan-300 font-semibold border border-cyan-500/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <div className="flex items-center gap-3">
            <Settings className="w-4 h-4" />
            <span>Settings & Admin</span>
          </div>
        </button>
      </nav>

      {/* Active User Card at Bottom */}
      <div className="p-3 m-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <PlayerAvatar player={activePlayer} size="sm" />
          <div className="min-w-0">
            <div className="text-xs font-bold text-white truncate flex items-center gap-1.5">
              <span>{activePlayer.name}</span>
              <span className="text-[9px] px-1 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-mono">
                YOU
              </span>
            </div>
            <div className="text-[10px] text-slate-400 truncate">{activePlayer.nickname}</div>
          </div>
        </div>
        <button
          onClick={() => onSelectTab('players')}
          className="p-1.5 text-slate-500 hover:text-slate-300 rounded-lg hover:bg-slate-800 transition-colors"
          title="Switch Player"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};
