import React, { useState, useEffect, useMemo } from 'react';
import {
  Player,
  Problem,
  Solve,
  PlayerId,
  SolveStatus,
  ProgrammingLanguage,
  Difficulty,
  Platform,
  AppSettings,
} from '../../types';
import { Modal } from '../ui/Modal';
import { DifficultyBadge } from '../ui/DifficultyBadge';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { getPointsForDifficulty, isProblemAlreadySolvedByPlayer, calculateSolvePoints } from '../../lib/scoring';
import { triggerVictoryConfetti } from '../ui/ConfettiTrigger';
import { Zap, ExternalLink, Search, CheckCircle2, AlertCircle } from 'lucide-react';

interface LogSolveModalProps {
  isOpen: boolean;
  onClose: () => void;
  players: Player[];
  problems: Problem[];
  solves: Solve[];
  activePlayer: Player;
  settings: AppSettings;
  preselectedProblemId?: string;
  onLogSolve: (params: {
    playerId: PlayerId;
    problemId: string;
    language: ProgrammingLanguage;
    status: SolveStatus;
    solvedAt?: string;
    notes?: string;
  }) => Promise<{ pointsAwarded: number; isDuplicate: boolean; } | void> | { pointsAwarded: number; isDuplicate: boolean; };
}

export const LogSolveModal: React.FC<LogSolveModalProps> = ({
  isOpen,
  onClose,
  players,
  problems,
  solves,
  activePlayer,
  settings,
  preselectedProblemId,
  onLogSolve,
}) => {
  const [selectedPlayerId, setSelectedPlayerId] = useState<PlayerId>(activePlayer.id);
  const [selectedProblemId, setSelectedProblemId] = useState<string>(preselectedProblemId || problems[0]?.id || '');
  const [searchProblemQuery, setSearchProblemQuery] = useState('');
  const [language, setLanguage] = useState<ProgrammingLanguage>(activePlayer.preferredLanguages[0] || 'C++');
  const [status, setStatus] = useState<SolveStatus>('Solved');
  const [solveDate, setSolveDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [notification, setNotification] = useState<{ type: 'success' | 'warn'; message: string } | null>(null);

  useEffect(() => {
    if (preselectedProblemId) {
      setSelectedProblemId(preselectedProblemId);
    }
  }, [preselectedProblemId]);

  useEffect(() => {
    setSelectedPlayerId(activePlayer.id);
    setLanguage(activePlayer.preferredLanguages[0] || 'C++');
  }, [activePlayer]);

  const selectedProblem = useMemo(() => {
    return problems.find((p) => p.id === selectedProblemId) || problems[0];
  }, [problems, selectedProblemId]);

  const filteredProblems = useMemo(() => {
    if (!searchProblemQuery) return problems.slice(0, 30);
    return problems.filter(
      (p) =>
        p.title.toLowerCase().includes(searchProblemQuery.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(searchProblemQuery.toLowerCase()))
    ).slice(0, 30);
  }, [problems, searchProblemQuery]);

  // Determine potential points
  const isDuplicate = useMemo(() => {
    if (!selectedProblem) return false;
    return isProblemAlreadySolvedByPlayer(selectedPlayerId, selectedProblem.id, solves);
  }, [selectedPlayerId, selectedProblem, solves]);

  const potentialPoints = useMemo(() => {
    if (!selectedProblem) return 0;
    return calculateSolvePoints(status, selectedProblem.difficulty, settings, isDuplicate);
  }, [status, selectedProblem, settings, isDuplicate]);

  const languagesList: ProgrammingLanguage[] = [
    'C++',
    'Java',
    'Python',
    'JavaScript',
    'TypeScript',
    'Go',
    'Rust',
    'C',
    'Other',
  ];

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProblem || isSubmitting) return;

    try {
      setIsSubmitting(true);
      const result = await onLogSolve({
        playerId: selectedPlayerId,
        problemId: selectedProblem.id,
        language,
        status,
        solvedAt: new Date(solveDate + 'T12:00:00Z').toISOString(),
        notes: notes.trim() || undefined,
      });

      const points = result ? result.pointsAwarded : 0;
      const isDup = result ? result.isDuplicate : false;

      if (points > 0) {
        triggerVictoryConfetti();
        setNotification({
          type: 'success',
          message: `🔥 +${points} points awarded to ${selectedPlayerId.toUpperCase()}!`,
        });
      } else if (isDup && status === 'Solved') {
        setNotification({
          type: 'warn',
          message: `Problem was already marked Solved by ${selectedPlayerId.toUpperCase()} (0 new points). Solve updated!`,
        });
      } else {
        setNotification({
          type: 'success',
          message: `Status updated to ${status}.`,
        });
      }

      setTimeout(() => {
        setNotification(null);
        setIsSubmitting(false);
        onClose();
      }, 1200);
    } catch (err: any) {
      console.error('Error logging solve:', err);
      setIsSubmitting(false);
      setNotification({
        type: 'warn',
        message: err?.message || 'Unable to save solve. Please check your connection and try again.',
      });
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2 text-white">
          <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <Zap className="w-4 h-4 fill-emerald-400" />
          </div>
          <span>LOG A PROBLEM SOLVE</span>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {notification && (
          <div
            className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 animate-fade-in ${
              notification.type === 'success'
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                : 'bg-amber-500/15 border-amber-500/30 text-amber-300'
            }`}
          >
            {notification.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
            )}
            <span>{notification.message}</span>
          </div>
        )}

        {/* 1. Player Selector */}
        <div>
          <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1.5">
            1. Player Competing
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {players.map((p) => {
              const isSelected = p.id === selectedPlayerId;
              return (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => setSelectedPlayerId(p.id)}
                  className={`flex items-center gap-2 p-2 rounded-xl text-xs font-bold border transition-all ${
                    isSelected
                      ? 'bg-cyan-500/20 text-cyan-200 border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                      : 'bg-slate-900/90 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <PlayerAvatar player={p} size="xs" showRing={false} />
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Problem Selector with live search */}
        <div>
          <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1.5">
            2. Select Problem
          </label>
          <div className="space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Type to filter problems (e.g. Two Sum, Kadane, Binary Search)..."
                value={searchProblemQuery}
                onChange={(e) => setSearchProblemQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <select
              value={selectedProblemId}
              onChange={(e) => setSelectedProblemId(e.target.value)}
              className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white focus:outline-none focus:border-cyan-500"
            >
              {filteredProblems.map((p) => (
                <option key={p.id} value={p.id}>
                  [{p.difficulty}] {p.title} ({p.platform})
                </option>
              ))}
            </select>
          </div>

          {/* Selected problem preview */}
          {selectedProblem && (
            <div className="mt-2 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white">{selectedProblem.title}</span>
                <DifficultyBadge difficulty={selectedProblem.difficulty} />
              </div>
              {selectedProblem.leetcodeUrl && (
                <a
                  href={selectedProblem.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center gap-1 text-[11px]"
                >
                  <span>LeetCode</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* 3. Programming Language & Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1.5">
              3. Programming Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as ProgrammingLanguage)}
              className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
            >
              {languagesList.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1.5">
              4. Solve Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as SolveStatus)}
              className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white focus:outline-none focus:border-cyan-500 font-bold"
            >
              <option value="Solved">🟢 Solved (Awards Points)</option>
              <option value="Attempted">🟡 Attempted (In Progress)</option>
              <option value="Revisit">🔴 Revisit (Review Required)</option>
              <option value="Not Solved">⚪ Not Solved</option>
            </select>
          </div>
        </div>

        {/* 5. Date & Notes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1.5">
              5. Date Solved
            </label>
            <input
              type="date"
              value={solveDate}
              onChange={(e) => setSolveDate(e.target.value)}
              className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1.5">
              6. Notes (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. O(N) time, O(1) space with two pointers"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Live Points Impact Preview */}
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-300">
            <span className="font-bold text-white">Points Calculation:</span>{' '}
            {status === 'Solved' ? (
              isDuplicate ? (
                <span className="text-amber-400">Already solved (0 duplicate points)</span>
              ) : (
                <span className="text-emerald-400">
                  {selectedProblem?.difficulty} Difficulty = +{potentialPoints} pts
                </span>
              )
            ) : (
              <span className="text-slate-400">Status "{status}" yields 0 points</span>
            )}
          </div>

          <div
            className={`px-3 py-1 rounded-full font-mono font-black text-xs ${
              potentialPoints > 0
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-glow-green'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            +{potentialPoints} PTS
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-glow-green transition-all"
          >
            <Zap className="w-4 h-4 fill-slate-950" />
            <span>Confirm & Log Solve</span>
          </button>
        </div>
      </form>
    </Modal>
  );
};
