import React, { useState, useMemo } from 'react';
import { Player, Problem, Solve, StriverProblem, AppSettings, AuthSessionUser } from '../../types';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { DifficultyBadge } from '../ui/DifficultyBadge';
import { AvatarUploadModal } from './AvatarUploadModal';
import { EditProfileModal } from './EditProfileModal';
import { calculateStreak } from '../../lib/streaks';
import { evaluatePlayerAchievements } from '../../lib/achievements';
import { formatRelativeTime } from '../../lib/dateUtils';
import {
  Flame,
  Trophy,
  CheckCircle2,
  BookOpen,
  Code2,
  Award,
  Calendar,
  Camera,
  Edit3,
  Globe,
  GraduationCap,
  MapPin,
  Target,
  Sparkles,
  ExternalLink,
  Shield,
  Layers,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';

interface PlayerProfileViewProps {
  player: Player;
  players: Player[];
  problems: Problem[];
  solves: Solve[];
  striverProblems: StriverProblem[];
  settings: AppSettings;
  currentUser?: AuthSessionUser | null;
  onOpenLogModal: (problemId?: string) => void;
  onSelectPlayer: (playerId: string) => void;
  onSaveAvatar?: (playerId: Player['id'], avatarDataUrl: string | undefined) => void;
  onUploadPlayerAvatar?: (playerId: Player['id'], file: File) => Promise<string | undefined>;
  onSaveProfile?: (playerId: Player['id'], data: Partial<Player>) => Promise<{ success: boolean; error: string | null }>;
}

export const PlayerProfileView: React.FC<PlayerProfileViewProps> = ({
  player,
  players,
  problems,
  solves,
  striverProblems,
  settings,
  currentUser,
  onOpenLogModal,
  onSelectPlayer,
  onSaveAvatar,
  onUploadPlayerAvatar,
  onSaveProfile,
}) => {
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);
  const [editProfileModalOpen, setEditProfileModalOpen] = useState(false);

  const isOwner = currentUser?.playerId === player.id;

  const problemMap = useMemo(() => new Map<string, Problem>(problems.map((p) => [p.id, p])), [problems]);

  const playerSolves = useMemo(() => {
    return solves.filter((s) => s.playerId === player.id);
  }, [solves, player.id]);

  const solvedSolves = useMemo(() => {
    return playerSolves.filter((s) => s.status === 'Solved');
  }, [playerSolves]);

  const problemDifficultyMap = useMemo(
    () => new Map(problems.map((p) => [p.id, p.difficulty])),
    [problems]
  );

  const streakInfo = useMemo(() => {
    return calculateStreak(playerSolves);
  }, [playerSolves]);

  // Unique solved problems and difficulty counts
  const { easyCount, mediumCount, hardCount, totalPoints } = useMemo(() => {
    const uniqueIds = new Set<string>();
    let e = 0, m = 0, h = 0, pts = 0;

    for (const s of solvedSolves) {
      if (!uniqueIds.has(s.problemId)) {
        uniqueIds.add(s.problemId);
        const prob = problemMap.get(s.problemId);
        const diff = prob?.difficulty || 'Easy';
        if (diff === 'Easy') {
          e++;
          pts += settings.easyPoints;
        } else if (diff === 'Medium') {
          m++;
          pts += settings.mediumPoints;
        } else if (diff === 'Hard') {
          h++;
          pts += settings.hardPoints;
        }
      }
    }
    return { easyCount: e, mediumCount: m, hardCount: h, totalPoints: pts };
  }, [solvedSolves, problemMap, settings]);

  // Striver progress
  const striverProblemIdSet = useMemo(() => new Set(striverProblems.map((sp) => sp.problemId)), [striverProblems]);
  const striverSolvedCount = useMemo(() => {
    return new Set(solvedSolves.filter((s) => striverProblemIdSet.has(s.problemId)).map((s) => s.problemId)).size;
  }, [solvedSolves, striverProblemIdSet]);
  const striverPct = striverProblems.length > 0 ? Math.round((striverSolvedCount / striverProblems.length) * 100) : 0;

  // Language Breakdown
  const languageData = useMemo(() => {
    const langCounts = new Map<string, number>();
    for (const s of solvedSolves) {
      langCounts.set(s.language, (langCounts.get(s.language) || 0) + 1);
    }
    return Array.from(langCounts.entries()).map(([name, value]) => ({ name, value }));
  }, [solvedSolves]);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4', '#E11D48'];

  // Achievements - Day 0 starts at 0 weekly wins
  const achievements = useMemo(() => {
    return evaluatePlayerAchievements(
      player.id,
      solves,
      problemDifficultyMap,
      striverProblems.length,
      striverSolvedCount,
      0, // Weekly wins start at 0
      totalPoints
    );
  }, [player.id, solves, problemDifficultyMap, striverProblems.length, striverSolvedCount, totalPoints]);

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-6">
      {/* 1. Player Switcher Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-1.5 rounded-2xl bg-slate-950/80 border border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase text-slate-500 px-3">Select Player:</span>
          {players.map((p) => {
            const isSelected = p.id === player.id;
            return (
              <button
                key={p.id}
                onClick={() => onSelectPlayer(p.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <PlayerAvatar player={p} size="xs" showRing={false} />
                <span>{p.name}</span>
              </button>
            );
          })}
        </div>

        {/* Edit Profile Quick Action */}
        <button
          onClick={() => setEditProfileModalOpen(true)}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-bold transition-all mr-1 ${
            isOwner
              ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.2)] hover:from-purple-500/30 hover:to-cyan-500/30'
              : 'bg-slate-900 text-slate-300 border border-slate-700 hover:border-slate-600'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>{isOwner ? 'Edit My Profile' : `Edit ${player.name}'s Profile`}</span>
        </button>
      </div>

      {/* 2. Main Profile Hero Card */}
      <div className="rounded-3xl glass-panel border border-slate-800 p-6 relative overflow-hidden shadow-2xl">
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-20"
          style={{ backgroundColor: player.color }}
        />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Clickable Avatar with Camera Overlay */}
            <div className="relative group flex-shrink-0">
              <PlayerAvatar
                player={player}
                size="xl"
                editable={true}
                onEditClick={() => setAvatarModalOpen(true)}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-black text-white">{player.name}</h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold border border-cyan-500/30">
                  {player.badge}
                </span>
                {isOwner && (
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-mono font-bold border border-emerald-500/30">
                    Verified Owner
                  </span>
                )}
              </div>

              {/* Prominent Nickname */}
              {player.nickname && (
                <div className="text-sm sm:text-base font-extrabold bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent flex items-center gap-1.5 font-mono">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>"{player.nickname}"</span>
                </div>
              )}

              {/* Role */}
              <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-slate-500" />
                <span>{player.role || 'DSA Contender'}</span>
              </div>

              {/* Bio */}
              {player.bio && (
                <p className="text-xs text-slate-400 mt-1 max-w-xl leading-relaxed italic">
                  "{player.bio}"
                </p>
              )}

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  onClick={() => setEditProfileModalOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-xs font-semibold text-cyan-300 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Profile Details</span>
                </button>

                <button
                  onClick={() => setAvatarModalOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Change Photo</span>
                </button>
              </div>
            </div>
          </div>

          {/* Points & Streak Spotlight */}
          <div className="flex items-center gap-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 w-full md:w-auto justify-around">
            <div className="text-center px-3">
              <div className="text-xs font-mono uppercase text-slate-400 font-bold">Total Points</div>
              <div className="text-3xl font-black font-mono text-white text-glow-cyan">
                {totalPoints}
              </div>
              <div className="text-[10px] text-cyan-400 font-mono">Difficulty Score</div>
            </div>

            <div className="w-[1px] h-10 bg-slate-800" />

            <div className="text-center px-3">
              <div className="text-xs font-mono uppercase text-slate-400 font-bold">Streak</div>
              <div className="text-3xl font-black font-mono text-amber-400 flex items-center justify-center gap-1">
                <Flame className={`w-6 h-6 ${streakInfo.currentStreak > 0 ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
                <span>{streakInfo.currentStreak}d</span>
              </div>
              <div className="text-[10px] text-slate-400 font-mono">Best: {streakInfo.bestStreak}d</div>
            </div>
          </div>
        </div>

        {/* 7-Day Streak Tracker */}
        <div className="mt-6 pt-5 border-t border-slate-800/80">
          <div className="text-xs font-mono font-bold uppercase text-slate-400 mb-2.5 flex items-center justify-between">
            <span>Weekly Streak Activity (Monday — Sunday)</span>
            <span className="text-amber-400 font-mono">
              {streakInfo.weekActivity.filter((d) => d.solved).length} / 7 Days Active
            </span>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {streakInfo.weekActivity.map((day) => (
              <div
                key={day.dayName}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  day.solved
                    ? 'bg-amber-500/20 border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                    : 'bg-slate-950/60 border-slate-800 text-slate-500'
                }`}
              >
                <div className="text-[11px] font-mono font-bold text-slate-300">{day.dayName}</div>
                <div className="mt-1 text-sm">{day.solved ? '🔥' : '⚪'}</div>
                <div className="text-[10px] font-mono mt-0.5 opacity-80">
                  {day.solved ? `${day.count} solved` : '0 solved'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. ⚔️ WEAPONS & CODING PROFILES ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ⚔️ WEAPONS (Arsenal of Languages & Tools) */}
        <div className="p-5 rounded-2xl glass-panel border border-slate-800 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-base">⚔️</span>
                <h3 className="text-sm font-bold text-white uppercase font-mono">
                  Weapons of Choice ({player.preferredLanguages?.length || 0})
                </h3>
              </div>
              <button
                onClick={() => setEditProfileModalOpen(true)}
                className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300"
              >
                + Equip More
              </button>
            </div>
            <p className="text-xs text-slate-400">
              Programming languages, systems, and specialized toolsets in this gladiator's active arsenal.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {player.preferredLanguages && player.preferredLanguages.length > 0 ? (
              player.preferredLanguages.map((lang) => (
                <div
                  key={lang}
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-cyan-500/30 text-cyan-200 text-xs font-mono font-bold flex items-center gap-1.5 shadow-sm hover:border-cyan-400 transition-all"
                >
                  <span className="text-[11px]">⚔️</span>
                  <span>{lang}</span>
                </div>
              ))
            ) : (
              <span className="text-xs text-slate-500 font-mono">No weapons equipped yet. Click Edit Profile to add.</span>
            )}
          </div>
        </div>

        {/* 🌐 CODING ARENA PROFILES */}
        <div className="p-5 rounded-2xl glass-panel border border-slate-800 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-bold text-white uppercase font-mono">
                  Coding Arena Profiles
                </h3>
              </div>
              <button
                onClick={() => setEditProfileModalOpen(true)}
                className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300"
              >
                Edit Handles
              </button>
            </div>
            <p className="text-xs text-slate-400">
              Direct links to competitive programming profiles on official platforms.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {/* LeetCode */}
            {player.leetcodeUsername ? (
              <a
                href={`https://leetcode.com/u/${player.leetcodeUsername.trim()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-sm"
              >
                <span>🟡 LeetCode:</span>
                <span>{player.leetcodeUsername}</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            ) : (
              <button
                onClick={() => setEditProfileModalOpen(true)}
                className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-500 hover:text-slate-300 text-[11px] font-mono"
              >
                + Connect LeetCode
              </button>
            )}

            {/* GitHub */}
            {player.githubUsername ? (
              <a
                href={`https://github.com/${player.githubUsername.trim()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-sm"
              >
                <span>🐙 GitHub:</span>
                <span>{player.githubUsername}</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            ) : (
              <button
                onClick={() => setEditProfileModalOpen(true)}
                className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-500 hover:text-slate-300 text-[11px] font-mono"
              >
                + Connect GitHub
              </button>
            )}

            {/* Codeforces */}
            {player.codeforcesUsername && (
              <a
                href={`https://codeforces.com/profile/${player.codeforcesUsername.trim()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-blue-300 text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-sm"
              >
                <span>🔷 Codeforces:</span>
                <span>{player.codeforcesUsername}</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            )}

            {/* CodeChef */}
            {player.codechefUsername && (
              <a
                href={`https://www.codechef.com/users/${player.codechefUsername.trim()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-amber-600/15 hover:bg-amber-600/25 border border-amber-600/30 text-amber-400 text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-sm"
              >
                <span>🍳 CodeChef:</span>
                <span>{player.codechefUsername}</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            )}

            {/* HackerRank */}
            {player.hackerrankUsername && (
              <a
                href={`https://www.hackerrank.com/profile/${player.hackerrankUsername.trim()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-sm"
              >
                <span>🟢 HackerRank:</span>
                <span>{player.hackerrankUsername}</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* 4. GLADIATOR DETAILS & DSA FOCUS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gladiator Background & Institution */}
        <div className="p-5 rounded-2xl glass-panel border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
            <GraduationCap className="w-4 h-4 text-purple-400" />
            <h3 className="text-sm font-bold text-white uppercase font-mono">
              Gladiator Identity & Origin
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">College / Institution</span>
              <span className="font-bold text-slate-200 mt-0.5 block truncate">
                {player.college || 'Not Specified'}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Branch / Discipline</span>
              <span className="font-bold text-slate-200 mt-0.5 block truncate">
                {player.branch || 'Not Specified'}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Year of Study</span>
              <span className="font-bold text-slate-200 mt-0.5 block truncate">
                {player.yearOfStudy || 'Not Specified'}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Base Location</span>
              <span className="font-bold text-slate-200 mt-0.5 block truncate flex items-center gap-1">
                <MapPin className="w-3 h-3 text-cyan-400 inline" />
                <span>{player.location || 'Cyber Arena'}</span>
              </span>
            </div>
          </div>
        </div>

        {/* DSA Mission & Focus */}
        <div className="p-5 rounded-2xl glass-panel border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
            <Target className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white uppercase font-mono">
              DSA Specialization & Mission
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Experience Tier</span>
              <span className="font-bold text-cyan-300 mt-0.5 block truncate">
                {player.experienceLevel || 'Gladiator Contender'}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Favorite Language</span>
              <span className="font-bold text-purple-300 mt-0.5 block truncate">
                {player.favoriteLanguage || player.preferredLanguages?.[0] || 'C++'}
              </span>
            </div>

            <div className="col-span-2 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Specialized DSA Topic</span>
              <span className="font-bold text-amber-300 mt-0.5 block truncate">
                ⭐ {player.favoriteTopic || 'All 18 Striver Modules'}
              </span>
            </div>

            <div className="col-span-2 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Active Season Goal</span>
              <span className="font-bold text-emerald-300 mt-0.5 block">
                🎯 {player.dsaGoal || 'Solve all 474 Striver A2Z roadmap problems and climb the leaderboard!'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 5. 4 Stats Cards (Read-Only Competitive Metrics) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl glass-panel border border-slate-800">
          <div className="text-xs font-semibold text-slate-400 uppercase">Solved Problems</div>
          <div className="text-2xl font-black font-mono text-white mt-1">
            {solvedSolves.length}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {easyCount}E • {mediumCount}M • {hardCount}H
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-800">
          <div className="text-xs font-semibold text-slate-400 uppercase">Striver Roadmap</div>
          <div className="text-2xl font-black font-mono text-cyan-300 mt-1">
            {striverPct}%
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {striverSolvedCount} / {striverProblems.length} Targets
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-800">
          <div className="text-xs font-semibold text-slate-400 uppercase">Achievements</div>
          <div className="text-2xl font-black font-mono text-purple-300 mt-1">
            {unlockedCount} / {achievements.length}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {Math.round((unlockedCount / achievements.length) * 100)}% Unlocked
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-800">
          <div className="text-xs font-semibold text-slate-400 uppercase">Weekly Wins</div>
          <div className="text-2xl font-black font-mono text-slate-400 mt-1">
            0 Titles
          </div>
          <div className="text-xs text-slate-500 mt-1 font-mono">
            Season Starting
          </div>
        </div>
      </div>

      {/* 6. Language Chart & Recent Solves Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Language Distribution */}
        <div className="p-5 rounded-2xl glass-panel border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-3">
            <Code2 className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white uppercase font-mono">
              Language Usage
            </h3>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            {languageData.length === 0 ? (
              <div className="text-xs text-slate-500 font-mono text-center">
                No solves logged yet.
                <br />
                Your languages will appear here.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={languageData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {languageData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono">
                            <span className="font-bold text-white">{payload[0].name}: </span>
                            <span className="text-cyan-300">{payload[0].value} solves</span>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="flex flex-wrap gap-2 justify-center mt-2">
            {languageData.length > 0 ? (
              languageData.map((item, i) => (
                <div key={item.name} className="flex items-center gap-1.5 text-xs font-mono text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  <span>{item.name} ({item.value})</span>
                </div>
              ))
            ) : (
              <span className="text-[11px] text-slate-500 font-mono">0 Languages Used</span>
            )}
          </div>
        </div>

        {/* Recent Solves Table */}
        <div className="lg:col-span-2 p-5 rounded-2xl glass-panel border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white uppercase font-mono">
                Recent Solves ({solvedSolves.length})
              </h3>
            </div>
            <button
              onClick={() => onOpenLogModal()}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer"
            >
              + Log Solve
            </button>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {solvedSolves.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400 font-mono space-y-1">
                <div className="text-slate-300 font-bold">No problems solved yet.</div>
                <div className="text-slate-500 text-[11px]">Start your first battle by logging a solve.</div>
              </div>
            ) : (
              solvedSolves.slice(0, 6).map((solve) => {
                const prob = problemMap.get(solve.problemId);
                return (
                  <div
                    key={solve.id}
                    className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0 flex items-center gap-2">
                      <span className="font-bold text-white truncate">{prob?.title || solve.problemId}</span>
                      {prob && <DifficultyBadge difficulty={prob.difficulty} />}
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                        {solve.language}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-[11px] font-mono font-bold text-emerald-400">
                        +{solve.points} pts
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {formatRelativeTime(solve.solvedAt)}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* 7. Dedicated Edit Profile Modal */}
      {onSaveProfile && (
        <EditProfileModal
          isOpen={editProfileModalOpen}
          onClose={() => setEditProfileModalOpen(false)}
          player={player}
          currentUser={currentUser}
          onSaveProfile={onSaveProfile}
          onUploadAvatar={onUploadPlayerAvatar}
        />
      )}

      {/* 8. Avatar Upload Modal */}
      {onSaveAvatar && (
        <AvatarUploadModal
          isOpen={avatarModalOpen}
          onClose={() => setAvatarModalOpen(false)}
          player={player}
          onSaveAvatar={onSaveAvatar}
        />
      )}
    </div>
  );
};
