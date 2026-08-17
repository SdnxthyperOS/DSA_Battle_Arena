import React, { useState, useMemo } from 'react';
import { Player, Problem, Solve, StriverProblem, AppSettings } from '../../types';
import { evaluatePlayerAchievements, EvaluatedAchievement } from '../../lib/achievements';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { formatRelativeTime } from '../../lib/dateUtils';
import {
  Award,
  Lock,
  CheckCircle2,
  Flame,
  Zap,
  Brain,
  Shield,
  Crown,
  Trophy,
  Rocket,
  Star,
  BookOpen,
  Sparkles,
  Globe,
  Activity as ActivityIcon,
  Flag,
} from 'lucide-react';

interface AchievementsViewProps {
  players: Player[];
  activePlayer: Player;
  problems: Problem[];
  solves: Solve[];
  striverProblems: StriverProblem[];
  settings: AppSettings;
  onSelectPlayer: (id: string) => void;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  players,
  activePlayer,
  problems,
  solves,
  striverProblems,
  settings,
  onSelectPlayer,
}) => {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [selectedPlayerId, setSelectedPlayerId] = useState<string>(activePlayer.id);

  const currentPlayer = players.find((p) => p.id === selectedPlayerId) || activePlayer;
  const problemDifficultyMap = useMemo(() => new Map(problems.map((p) => [p.id, p.difficulty])), [problems]);

  // Calculate stats for evaluation
  const playerSolves = useMemo(() => solves.filter((s) => s.playerId === currentPlayer.id), [solves, currentPlayer.id]);
  const solvedSolves = useMemo(() => playerSolves.filter((s) => s.status === 'Solved'), [playerSolves]);
  const striverIdSet = useMemo(() => new Set(striverProblems.map((sp) => sp.problemId)), [striverProblems]);
  const striverSolvedCount = useMemo(() => {
    return new Set(solvedSolves.filter((s) => striverIdSet.has(s.problemId)).map((s) => s.problemId)).size;
  }, [solvedSolves, striverIdSet]);

  const totalPoints = useMemo(() => {
    const uniqueIds = new Set<string>();
    let pts = 0;
    for (const s of solvedSolves) {
      if (!uniqueIds.has(s.problemId)) {
        uniqueIds.add(s.problemId);
        const diff = problemDifficultyMap.get(s.problemId) || 'Easy';
        pts += diff === 'Easy' ? settings.easyPoints : diff === 'Medium' ? settings.mediumPoints : settings.hardPoints;
      }
    }
    return pts;
  }, [solvedSolves, problemDifficultyMap, settings]);

  const evaluatedAchievements = useMemo(() => {
    return evaluatePlayerAchievements(
      currentPlayer.id,
      solves,
      problemDifficultyMap,
      striverProblems.length,
      striverSolvedCount,
      currentPlayer.id === 'dev' ? 1 : currentPlayer.id === 'sd' ? 1 : 0,
      totalPoints
    );
  }, [currentPlayer.id, solves, problemDifficultyMap, striverProblems.length, striverSolvedCount, totalPoints]);

  const filteredAchievements = useMemo(() => {
    if (filter === 'unlocked') return evaluatedAchievements.filter((a) => a.unlocked);
    if (filter === 'locked') return evaluatedAchievements.filter((a) => !a.unlocked);
    return evaluatedAchievements;
  }, [evaluatedAchievements, filter]);

  const renderIcon = (iconName: string, unlocked: boolean) => {
    const props = { className: `w-5 h-5 ${unlocked ? 'text-amber-400' : 'text-slate-500'}` };
    switch (iconName) {
      case 'Flag': return <Flag {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'Flame': return <Flame {...props} />;
      case 'Activity': return <ActivityIcon {...props} />;
      case 'Brain': return <Brain {...props} />;
      case 'Shield': return <Shield {...props} />;
      case 'Crown': return <Crown {...props} />;
      case 'Award': return <Award {...props} />;
      case 'Rocket': return <Rocket {...props} />;
      case 'Star': return <Star {...props} />;
      case 'Trophy': return <Trophy {...props} />;
      case 'BookOpen': return <BookOpen {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      case 'Globe': return <Globe {...props} />;
      default: return <Award {...props} />;
    }
  };

  const getRarityBadge = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border-amber-500/40 shadow-glow-gold';
      case 'epic':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40 shadow-glow-purple';
      case 'rare':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-glow-cyan';
      default:
        return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  const unlockedTotal = evaluatedAchievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Award className="w-6 h-6 text-amber-400" />
            <span>HALL OF ACHIEVEMENTS</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Unlock badges by conquering problems, maintaining streaks, and mastering Striver A2Z
          </p>
        </div>

        {/* Player Switcher */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs">
          {players.map((p) => {
            const isSelected = p.id === currentPlayer.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedPlayerId(p.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-all ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <PlayerAvatar player={p} size="xs" showRing={false} />
                <span>{p.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Overview Progress Banner */}
      <div className="p-5 rounded-2xl glass-panel border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <PlayerAvatar player={currentPlayer} size="md" />
          <div>
            <div className="font-extrabold text-white text-base">
              {currentPlayer.name}'s Showcase ({unlockedTotal}/{evaluatedAchievements.length} Badges)
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {Math.round((unlockedTotal / evaluatedAchievements.length) * 100)}% Completed
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
              filter === 'all' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400'
            }`}
          >
            All ({evaluatedAchievements.length})
          </button>
          <button
            onClick={() => setFilter('unlocked')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
              filter === 'unlocked' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400'
            }`}
          >
            Unlocked ({unlockedTotal})
          </button>
          <button
            onClick={() => setFilter('locked')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
              filter === 'locked' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400'
            }`}
          >
            Locked ({evaluatedAchievements.length - unlockedTotal})
          </button>
        </div>
      </div>

      {/* Achievement Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredAchievements.map(({ achievement, unlocked, progress, maxProgress, unlockedAt }) => {
          const pct = Math.round((progress / maxProgress) * 100);

          return (
            <div
              key={achievement.id}
              className={`p-4 rounded-2xl glass-panel border flex flex-col justify-between transition-all duration-200 ${
                unlocked
                  ? 'border-amber-500/30 bg-gradient-to-b from-amber-500/[0.05] to-slate-900/90 shadow-card-glow'
                  : 'border-slate-800/80 opacity-70 hover:opacity-100'
              }`}
            >
              {/* Top: Icon + Rarity Badge */}
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                    unlocked
                      ? 'bg-amber-500/20 border-amber-500/40 shadow-glow-gold'
                      : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  {unlocked ? renderIcon(achievement.icon, true) : <Lock className="w-4 h-4 text-slate-500" />}
                </div>

                <span
                  className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${getRarityBadge(
                    achievement.rarity
                  )}`}
                >
                  {achievement.rarity}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-1 my-2">
                <div className="font-extrabold text-sm text-white">{achievement.name}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{achievement.description}</p>
              </div>

              {/* Bottom Progress Bar / Unlock Status */}
              <div className="pt-3 border-t border-slate-800/80 mt-2">
                {unlocked ? (
                  <div className="flex items-center justify-between text-xs text-emerald-400 font-mono font-bold">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Unlocked</span>
                    </span>
                    {unlockedAt && (
                      <span className="text-[10px] text-slate-500 font-normal">
                        {formatRelativeTime(unlockedAt)}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>Progress</span>
                      <span>
                        {progress} / {maxProgress}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-slate-500 rounded-full transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
