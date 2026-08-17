import React, { useState, useMemo } from 'react';
import { Player, Problem, Solve, StriverProblem, AppSettings } from '../../types';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { calculateStreak } from '../../lib/streaks';
import { Swords, Flame, Trophy, Target, Award, ArrowRight } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';

interface PvPArenaViewProps {
  players: Player[];
  problems: Problem[];
  solves: Solve[];
  striverProblems: StriverProblem[];
  settings: AppSettings;
}

export const PvPArenaView: React.FC<PvPArenaViewProps> = ({
  players,
  problems,
  solves,
  striverProblems,
  settings,
}) => {
  const [player1Id, setPlayer1Id] = useState<string>('dev');
  const [player2Id, setPlayer2Id] = useState<string>('sd');

  const p1 = players.find((p) => p.id === player1Id) || players[0];
  const p2 = players.find((p) => p.id === player2Id) || players[1];

  const problemMap = useMemo(() => new Map<string, Problem>(problems.map((p) => [p.id, p])), [problems]);

  const getPlayerMetrics = (playerId: string) => {
    const playerSolves = solves.filter((s) => s.playerId === playerId && s.status === 'Solved');
    const uniqueIds = new Set<string>();
    let easy = 0, medium = 0, hard = 0, points = 0;

    for (const s of playerSolves) {
      if (!uniqueIds.has(s.problemId)) {
        uniqueIds.add(s.problemId);
        const prob = problemMap.get(s.problemId);
        const diff = prob?.difficulty || 'Easy';
        if (diff === 'Easy') {
          easy++;
          points += settings.easyPoints;
        } else if (diff === 'Medium') {
          medium++;
          points += settings.mediumPoints;
        } else if (diff === 'Hard') {
          hard++;
          points += settings.hardPoints;
        }
      }
    }

    const streak = calculateStreak(playerSolves);
    const striverIdSet = new Set(striverProblems.map((sp) => sp.problemId));
    const striverSolved = new Set(playerSolves.filter((s) => striverIdSet.has(s.problemId)).map((s) => s.problemId)).size;
    const striverPct = striverProblems.length > 0 ? Math.round((striverSolved / striverProblems.length) * 100) : 0;

    return {
      points,
      totalSolved: uniqueIds.size,
      easy,
      medium,
      hard,
      currentStreak: streak.currentStreak,
      bestStreak: streak.bestStreak,
      striverPct,
      weeklyWins: playerId === 'dev' ? 1 : playerId === 'sd' ? 1 : 0,
    };
  };

  const m1 = useMemo(() => getPlayerMetrics(p1.id), [p1.id, solves, problemMap, settings, striverProblems]);
  const m2 = useMemo(() => getPlayerMetrics(p2.id), [p2.id, solves, problemMap, settings, striverProblems]);

  const bothZero = m1.points === 0 && m2.points === 0;
  const p1Leader = !bothZero && m1.points > m2.points;
  const p2Leader = !bothZero && m2.points > m1.points;
  const pointDiff = Math.abs(m1.points - m2.points);

  const comparisonData = [
    { metric: 'Points', [p1.name]: m1.points, [p2.name]: m2.points },
    { metric: 'Solved', [p1.name]: m1.totalSolved, [p2.name]: m2.totalSolved },
    { metric: 'Easy', [p1.name]: m1.easy, [p2.name]: m2.easy },
    { metric: 'Medium', [p1.name]: m1.medium, [p2.name]: m2.medium },
    { metric: 'Hard', [p1.name]: m1.hard, [p2.name]: m2.hard },
    { metric: 'Streak (d)', [p1.name]: m1.currentStreak, [p2.name]: m2.currentStreak },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Swords className="w-6 h-6 text-purple-400" />
            <span>PLAYER VS PLAYER SHOWDOWN</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Head-to-head algorithmic battle analysis
          </p>
        </div>

        {/* Combatant Selectors */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs">
          <select
            value={player1Id}
            onChange={(e) => setPlayer1Id(e.target.value)}
            className="py-1.5 px-3 rounded-xl bg-slate-900 border border-slate-700 text-cyan-300 font-bold focus:outline-none"
          >
            {players.map((p) => (
              <option key={p.id} value={p.id} disabled={p.id === player2Id}>
                {p.name}
              </option>
            ))}
          </select>

          <span className="font-mono font-black text-slate-500">VS</span>

          <select
            value={player2Id}
            onChange={(e) => setPlayer2Id(e.target.value)}
            className="py-1.5 px-3 rounded-xl bg-slate-900 border border-slate-700 text-purple-300 font-bold focus:outline-none"
          >
            {players.map((p) => (
              <option key={p.id} value={p.id} disabled={p.id === player1Id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Arena Versus Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        {/* Combatant 1 Card */}
        <div
          className={`p-5 rounded-2xl glass-panel border transition-all text-center flex flex-col items-center ${
            p1Leader ? 'border-cyan-500/50 shadow-glow-cyan' : 'border-slate-800'
          }`}
        >
          <PlayerAvatar player={p1} size="xl" />
          <h3 className="text-xl font-black text-white mt-3">{p1.name}</h3>
          <div className="text-xs text-slate-400 font-medium">{p1.role}</div>
          <div className="mt-3 font-mono text-3xl font-black text-cyan-400">
            {m1.points} <span className="text-xs text-slate-400">PTS</span>
          </div>
          {p1Leader && (
            <span className="mt-2 text-[11px] font-bold font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              +{pointDiff} pts Leader 🔥
            </span>
          )}
        </div>

        {/* VS Center Badge */}
        <div className="text-center p-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 via-purple-600 to-pink-500 mx-auto flex items-center justify-center text-2xl shadow-[0_0_30px_rgba(139,92,246,0.4)]">
            ⚔️
          </div>
          <div className="text-xs font-mono font-bold text-slate-400 uppercase mt-2">
            Direct Matchup
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            {p1Leader ? `${p1.name} holds the lead` : p2Leader ? `${p2.name} holds the lead` : 'Dead Tie!'}
          </div>
        </div>

        {/* Combatant 2 Card */}
        <div
          className={`p-5 rounded-2xl glass-panel border transition-all text-center flex flex-col items-center ${
            p2Leader ? 'border-purple-500/50 shadow-glow-purple' : 'border-slate-800'
          }`}
        >
          <PlayerAvatar player={p2} size="xl" />
          <h3 className="text-xl font-black text-white mt-3">{p2.name}</h3>
          <div className="text-xs text-slate-400 font-medium">{p2.role}</div>
          <div className="mt-3 font-mono text-3xl font-black text-purple-400">
            {m2.points} <span className="text-xs text-slate-400">PTS</span>
          </div>
          {p2Leader && (
            <span className="mt-2 text-[11px] font-bold font-mono px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
              +{pointDiff} pts Leader 🔥
            </span>
          )}
        </div>
      </div>

      {/* Head to Head Comparison Metrics Table & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Comparative Metrics Table */}
        <div className="p-5 rounded-2xl glass-panel border border-slate-800 space-y-3">
          <div className="text-sm font-bold text-white uppercase font-mono mb-4">
            Metric Head-to-Head
          </div>

          {[
            { label: 'Total Points', v1: m1.points, v2: m2.points },
            { label: 'Total Solved', v1: m1.totalSolved, v2: m2.totalSolved },
            { label: 'Easy Solves (1pt)', v1: m1.easy, v2: m2.easy },
            { label: 'Medium Solves (3pts)', v1: m1.medium, v2: m2.medium },
            { label: 'Hard Solves (5pts)', v1: m1.hard, v2: m2.hard },
            { label: 'Current Streak', v1: `${m1.currentStreak}d`, v2: `${m2.currentStreak}d` },
            { label: 'Striver A2Z Progress', v1: `${m1.striverPct}%`, v2: `${m2.striverPct}%` },
            { label: 'Season Champions', v1: m1.weeklyWins, v2: m2.weeklyWins },
          ].map((row, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-xs"
            >
              <span className={`font-mono font-bold w-16 text-left ${p1.color ? 'text-cyan-400' : 'text-white'}`}>
                {row.v1}
              </span>
              <span className="text-slate-400 font-semibold text-center flex-1">{row.label}</span>
              <span className={`font-mono font-bold w-16 text-right ${p2.color ? 'text-purple-400' : 'text-white'}`}>
                {row.v2}
              </span>
            </div>
          ))}
        </div>

        {/* Side by Side Comparative Chart */}
        <div className="p-5 rounded-2xl glass-panel border border-slate-800 flex flex-col justify-between">
          <div className="text-sm font-bold text-white uppercase font-mono mb-4">
            Comparative Distribution Chart
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="metric" stroke="#64748B" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <YAxis stroke="#64748B" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono">
                          <div className="font-bold text-white mb-1">{label}</div>
                          {payload.map((p: any, idx: number) => (
                            <div key={idx} className="flex justify-between gap-4" style={{ color: p.color }}>
                              <span>{p.name}:</span>
                              <span className="font-bold text-white">{p.value}</span>
                            </div>
                          ))}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend formatter={(value) => <span className="text-slate-300 text-xs font-bold">{value}</span>} />
                <Bar dataKey={p1.name} fill="#06B6D4" radius={[4, 4, 0, 0]} />
                <Bar dataKey={p2.name} fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
