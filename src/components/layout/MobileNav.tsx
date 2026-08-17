import React from 'react';
import {
  LayoutDashboard,
  Trophy,
  BookOpen,
  Code2,
  Users2,
  Swords,
  Award,
} from 'lucide-react';
import { TabId } from './Sidebar';

interface MobileNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeTab, onSelectTab }) => {
  const items = [
    { id: 'dashboard' as TabId, label: 'Arena', icon: LayoutDashboard },
    { id: 'leaderboard' as TabId, label: 'Ranks', icon: Trophy },
    { id: 'striver' as TabId, label: 'Roadmap', icon: BookOpen },
    { id: 'pvp' as TabId, label: 'PvP', icon: Swords },
    { id: 'problems' as TabId, label: 'Problems', icon: Code2 },
    { id: 'players' as TabId, label: 'Players', icon: Users2 },
    { id: 'achievements' as TabId, label: 'Badges', icon: Award },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0A0E17]/95 border-t border-slate-800/80 backdrop-blur-xl px-2 py-1.5 flex items-center justify-around">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
              isActive
                ? 'text-cyan-400 font-bold scale-105'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
            <span className="text-[10px] mt-0.5 font-medium">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
