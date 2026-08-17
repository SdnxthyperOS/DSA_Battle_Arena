import React, { useState } from 'react';
import { StriverTopic, Problem, Player, Solve, SolveStatus, PlayerId } from '../../types';
import { StriverProblemRow } from './StriverProblemRow';
import { ChevronDown, ChevronUp, Layers, CheckCircle2 } from 'lucide-react';

interface StriverTopicAccordionProps {
  topic: StriverTopic;
  problems: Problem[];
  players: Player[];
  solves: Solve[];
  activePlayer: Player;
  onToggleStatus: (playerId: PlayerId, problemId: string, status: SolveStatus) => void;
  onOpenLogModal: (problemId: string) => void;
  defaultExpanded?: boolean;
}

export const StriverTopicAccordion: React.FC<StriverTopicAccordionProps> = ({
  topic,
  problems,
  players,
  solves,
  activePlayer,
  onToggleStatus,
  onOpenLogModal,
  defaultExpanded = true,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  // Calculate solve completion per player for this topic
  const topicProblemIds = new Set(problems.map((p) => p.id));
  const totalTopicProblems = problems.length;

  const playerCompletions = players.map((p) => {
    const solvedInTopic = solves.filter(
      (s) => s.playerId === p.id && s.status === 'Solved' && topicProblemIds.has(s.problemId)
    ).length;
    const pct = totalTopicProblems > 0 ? Math.round((solvedInTopic / totalTopicProblems) * 100) : 0;
    return {
      player: p,
      solved: solvedInTopic,
      pct,
    };
  });

  return (
    <div className="rounded-2xl glass-panel border border-slate-800/90 overflow-hidden shadow-lg transition-all">
      {/* Header Bar */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:bg-slate-800/40 transition-colors select-none"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-mono font-black flex-shrink-0">
            {topic.stepNumber}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-white text-base tracking-wide">
                Step {topic.stepNumber}: {topic.title}
              </h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono font-semibold">
                {totalTopicProblems} problems
              </span>
            </div>
            <p className="text-xs text-slate-400 truncate mt-0.5">{topic.subtitle}</p>
          </div>
        </div>

        {/* Right side: 4-player topic progress badges */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            {playerCompletions.map(({ player, pct }) => (
              <div
                key={player.id}
                className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] font-mono"
                title={`${player.name}: ${pct}% completed`}
              >
                <span className="font-bold text-slate-400">{player.name}:</span>
                <span
                  className={`font-bold ${
                    pct === 100 ? 'text-emerald-400' : pct > 0 ? 'text-cyan-400' : 'text-slate-500'
                  }`}
                >
                  {pct}%
                </span>
              </div>
            ))}
          </div>

          <div className="p-1 text-slate-400 hover:text-white">
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>
      </div>

      {/* Accordion Content: Problem List */}
      {isExpanded && (
        <div className="border-t border-slate-800/80 bg-slate-950/40 p-3 sm:p-4 space-y-2 animate-fade-in">
          {problems.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500 font-mono">
              No problems mapped to this topic yet.
            </div>
          ) : (
            problems.map((problem, idx) => (
              <StriverProblemRow
                key={problem.id}
                index={idx + 1}
                problem={problem}
                players={players}
                solves={solves}
                activePlayer={activePlayer}
                onToggleStatus={onToggleStatus}
                onOpenLogModal={onOpenLogModal}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
};
