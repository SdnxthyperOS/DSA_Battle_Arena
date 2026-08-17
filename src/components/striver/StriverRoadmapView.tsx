import React, { useState, useMemo } from 'react';
import { StriverTopic, StriverProblem, Problem, Player, Solve, SolveStatus, PlayerId, Difficulty } from '../../types';
import { StriverTopicAccordion } from './StriverTopicAccordion';
import { StatusDot } from '../ui/StatusDot';
import { BookOpen, Search, Filter, Layers } from 'lucide-react';

interface StriverRoadmapViewProps {
  striverTopics: StriverTopic[];
  striverProblems: StriverProblem[];
  problems: Problem[];
  players: Player[];
  solves: Solve[];
  activePlayer: Player;
  onToggleStatus: (playerId: PlayerId, problemId: string, status: SolveStatus) => void;
  onOpenLogModal: (problemId: string) => void;
}

export const StriverRoadmapView: React.FC<StriverRoadmapViewProps> = ({
  striverTopics,
  striverProblems,
  problems,
  players,
  solves,
  activePlayer,
  onToggleStatus,
  onOpenLogModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');

  const problemMap = useMemo(() => new Map<string, Problem>(problems.map((p) => [p.id, p])), [problems]);

  // Group problems by topic
  const problemsByTopic = useMemo(() => {
    const map = new Map<string, Problem[]>();
    for (const topic of striverTopics) {
      map.set(topic.id, []);
    }

    for (const sp of striverProblems) {
      const prob = problemMap.get(sp.problemId);
      if (prob) {
        // Filter by search query
        if (
          searchQuery &&
          !prob.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !prob.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
        ) {
          continue;
        }

        // Filter by difficulty
        if (difficultyFilter !== 'all' && prob.difficulty !== difficultyFilter) {
          continue;
        }

        const list = map.get(sp.topicId) || [];
        list.push(prob);
        map.set(sp.topicId, list);
      }
    }

    return map;
  }, [striverTopics, striverProblems, problemMap, searchQuery, difficultyFilter]);

  const sortedTopics = useMemo(() => {
    return [...striverTopics]
      .filter((t) => selectedTopicId === 'all' || t.id === selectedTopicId)
      .sort((a, b) => a.orderIndex - b.orderIndex);
  }, [striverTopics, selectedTopicId]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-cyan-400" />
            <span>STRIVER A2Z ROADMAP</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Complete Take U Forward roadmap tracked live for DEV, PRITHI, SAGGY, and SD
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs">
          <span className="text-slate-400 font-mono font-bold uppercase text-[10px]">Legend:</span>
          <StatusDot status="Solved" showLabel={true} size="sm" />
          <StatusDot status="Attempted" showLabel={true} size="sm" />
          <StatusDot status="Revisit" showLabel={true} size="sm" />
          <StatusDot status="Not Solved" showLabel={true} size="sm" />
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl glass-panel border border-slate-800 flex flex-col sm:flex-row items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search problems, topics, tags (e.g. Two Sum, Arrays, DP)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700/80 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>

        {/* Topic Filter */}
        <select
          value={selectedTopicId}
          onChange={(e) => setSelectedTopicId(e.target.value)}
          className="w-full sm:w-56 py-2 px-3 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
        >
          <option value="all">All Striver Steps ({striverTopics.length} Topics)</option>
          {striverTopics.map((t) => (
            <option key={t.id} value={t.id}>
              Step {t.stepNumber}: {t.title}
            </option>
          ))}
        </select>

        {/* Difficulty Filter */}
        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          className="w-full sm:w-36 py-2 px-3 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
        >
          <option value="all">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {/* Topics Accordion List */}
      <div className="space-y-4">
        {sortedTopics.map((topic) => {
          const topicProblems = problemsByTopic.get(topic.id) || [];
          if (searchQuery && topicProblems.length === 0) return null;

          return (
            <StriverTopicAccordion
              key={topic.id}
              topic={topic}
              problems={topicProblems}
              players={players}
              solves={solves}
              activePlayer={activePlayer}
              onToggleStatus={onToggleStatus}
              onOpenLogModal={onOpenLogModal}
              defaultExpanded={selectedTopicId !== 'all' || topic.stepNumber <= 4}
            />
          );
        })}
      </div>
    </div>
  );
};
