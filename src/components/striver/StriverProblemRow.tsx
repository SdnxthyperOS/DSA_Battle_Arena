import React, { useState } from 'react';
import { Problem, Player, Solve, SolveStatus, PlayerId } from '../../types';
import { DifficultyBadge } from '../ui/DifficultyBadge';
import { StatusDot } from '../ui/StatusDot';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { ExternalLink, BookOpen, Check, Edit3 } from 'lucide-react';

interface StriverProblemRowProps {
  index: number;
  problem: Problem;
  players: Player[];
  solves: Solve[];
  activePlayer: Player;
  onToggleStatus: (playerId: PlayerId, problemId: string, status: SolveStatus) => void;
  onOpenLogModal: (problemId: string) => void;
}

export const StriverProblemRow: React.FC<StriverProblemRowProps> = ({
  index,
  problem,
  players,
  solves,
  activePlayer,
  onToggleStatus,
  onOpenLogModal,
}) => {
  const [activePickerPlayer, setActivePickerPlayer] = useState<string | null>(null);

  // Map each player to their solve status for this problem
  const getPlayerStatus = (playerId: PlayerId): SolveStatus => {
    const solve = solves.find((s) => s.playerId === playerId && s.problemId === problem.id);
    return solve ? solve.status : 'Not Solved';
  };

  const statusCycle: SolveStatus[] = ['Solved', 'Attempted', 'Revisit', 'Not Solved'];

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-slate-950/50 hover:bg-slate-900/60 border border-slate-800/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-3">
      {/* Left: Problem Title, Tags, Links */}
      <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
        <span className="text-xs font-mono font-bold text-slate-500 w-6 flex-shrink-0 text-center">
          {index < 10 ? `0${index}` : index}
        </span>

        <div className="space-y-1 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-sm text-slate-100 hover:text-cyan-300 transition-colors">
              {problem.title}
            </span>
            <DifficultyBadge difficulty={problem.difficulty} />
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
            {problem.leetcodeUrl && (
              <a
                href={problem.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
                title="Open Official LeetCode Problem"
              >
                <span>LeetCode</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}

            {problem.striverUrl && (
              <a
                href={problem.striverUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-200 transition-colors"
                title="Open Striver Explanation"
              >
                <BookOpen className="w-3 h-3 text-amber-400" />
                <span>Striver Guide</span>
              </a>
            )}

            {problem.tags && problem.tags.length > 0 && (
              <span className="text-[11px] text-slate-400 hidden sm:inline font-mono">
                [{problem.tags.slice(0, 2).join(', ')}]
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right: 4-Player Interactive Status Dots Matrix */}
      <div className="flex items-center justify-between md:justify-end gap-3 sm:gap-4 pt-2 md:pt-0 border-t md:border-t-0 border-slate-800/80">
        <div className="flex items-center gap-2 sm:gap-3 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-800">
          {players.map((p) => {
            const status = getPlayerStatus(p.id);
            const isSelf = p.id === activePlayer.id;

            return (
              <div key={p.id} className="relative flex items-center gap-1">
                <button
                  onClick={() => {
                    if (isSelf) {
                      // Cycle to next status
                      const currentIdx = statusCycle.indexOf(status);
                      const nextStatus = statusCycle[(currentIdx + 1) % statusCycle.length];
                      onToggleStatus(p.id, problem.id, nextStatus);
                    } else {
                      setActivePickerPlayer(activePickerPlayer === p.id ? null : p.id);
                    }
                  }}
                  className={`flex items-center gap-1.5 p-1 rounded-lg transition-all ${
                    isSelf ? 'bg-slate-800 hover:bg-slate-700 ring-1 ring-cyan-500/40' : 'hover:bg-slate-800'
                  }`}
                  title={`${p.name}: ${status} ${isSelf ? '(Click to cycle status)' : ''}`}
                >
                  <span className="text-[10px] font-bold font-mono text-slate-400">{p.name}</span>
                  <StatusDot status={status} size="sm" />
                </button>

                {/* Status Picker popover for other players if clicked */}
                {activePickerPlayer === p.id && (
                  <>
                    <div
                      className="fixed inset-0 z-20"
                      onClick={() => setActivePickerPlayer(null)}
                    />
                    <div className="absolute right-0 top-full mt-1.5 z-30 p-2 rounded-xl glass-panel border border-slate-700 shadow-2xl space-y-1 w-32 animate-scale-up">
                      <div className="text-[9px] font-mono text-slate-400 uppercase px-1 pb-1">
                        Set {p.name}'s Status
                      </div>
                      {statusCycle.map((st) => (
                        <button
                          key={st}
                          onClick={() => {
                            onToggleStatus(p.id, problem.id, st);
                            setActivePickerPlayer(null);
                          }}
                          className="w-full flex items-center justify-between p-1 rounded-lg text-xs hover:bg-slate-800 text-slate-200"
                        >
                          <StatusDot status={st} size="sm" showLabel={true} />
                          {status === st && <Check className="w-3 h-3 text-cyan-400" />}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Log Solve Modal Trigger */}
        <button
          onClick={() => onOpenLogModal(problem.id)}
          className="p-1.5 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors"
          title="Open Solve Logger for this problem"
        >
          <Edit3 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
