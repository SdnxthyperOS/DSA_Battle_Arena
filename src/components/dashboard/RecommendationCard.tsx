import React from 'react';
import { Player, Problem, Solve, StriverTopic, StriverProblem } from '../../types';
import { getPlayerRecommendations } from '../../lib/recommendations';
import { DifficultyBadge } from '../ui/DifficultyBadge';
import { Sparkles, ExternalLink, Zap, ArrowRight } from 'lucide-react';

interface RecommendationCardProps {
  activePlayer: Player;
  players: Player[];
  problems: Problem[];
  solves: Solve[];
  striverTopics: StriverTopic[];
  striverProblems: StriverProblem[];
  onOpenLogModalWithProblem: (problemId: string) => void;
  onNavigateToStriver: () => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  activePlayer,
  players,
  problems,
  solves,
  striverTopics,
  striverProblems,
  onOpenLogModalWithProblem,
  onNavigateToStriver,
}) => {
  const recommendations = getPlayerRecommendations(
    activePlayer.id,
    players,
    problems,
    solves,
    striverTopics,
    striverProblems
  );

  const topRec = recommendations[0];

  if (!topRec) return null;

  return (
    <div className="relative rounded-2xl glass-panel border border-cyan-500/30 p-5 overflow-hidden shadow-card-glow">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
              What Should I Solve Next?
            </h2>
            <p className="text-xs text-slate-400">
              Personalized roadmap target for <span className="text-cyan-300 font-bold">{activePlayer.name}</span>
            </p>
          </div>
        </div>

        <button
          onClick={onNavigateToStriver}
          className="hidden sm:flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <span>Striver Roadmap</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Recommendation Main Box */}
      <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-base font-bold text-white hover:text-cyan-300 transition-colors">
              {topRec.problem.title}
            </span>
            <DifficultyBadge difficulty={topRec.problem.difficulty} />
            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30">
              {topRec.badge}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {topRec.reason}
          </p>

          <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
            <span>Topic: <strong className="text-slate-200">{topRec.topicTitle}</strong></span>
            {topRec.problem.acceptanceRate && (
              <>
                <span>•</span>
                <span>Acceptance: <strong className="text-slate-200">{topRec.problem.acceptanceRate}</strong></span>
              </>
            )}
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex items-center gap-2.5 flex-shrink-0 w-full md:w-auto">
          {topRec.problem.leetcodeUrl && (
            <a
              href={topRec.problem.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
            >
              <span>LeetCode</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <button
            onClick={() => onOpenLogModalWithProblem(topRec.problem.id)}
            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-glow-green transition-all"
          >
            <Zap className="w-3.5 h-3.5 fill-slate-950" />
            <span>Log Solve</span>
          </button>
        </div>
      </div>
    </div>
  );
};
