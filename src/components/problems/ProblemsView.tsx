import React, { useState, useMemo } from 'react';
import { Problem, Player, Solve, StriverTopic } from '../../types';
import { DifficultyBadge } from '../ui/DifficultyBadge';
import { StatusDot } from '../ui/StatusDot';
import { Code2, Search, ExternalLink, Filter, Zap } from 'lucide-react';

interface ProblemsViewProps {
  problems: Problem[];
  players: Player[];
  solves: Solve[];
  striverTopics: StriverTopic[];
  onOpenLogModal: (problemId?: string) => void;
}

export const ProblemsView: React.FC<ProblemsViewProps> = ({
  problems,
  players,
  solves,
  striverTopics,
  onOpenLogModal,
}) => {
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [topicFilter, setTopicFilter] = useState('all');
  const [platformFilter, setPlatformFilter] = useState('all');

  const topicMap = useMemo(
    () => new Map<string, StriverTopic>(striverTopics.map((t) => [t.id, t])),
    [striverTopics]
  );

  const filteredProblems = useMemo(() => {
    return problems.filter((p) => {
      if (
        search &&
        !p.title.toLowerCase().includes(search.toLowerCase()) &&
        !p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      ) {
        return false;
      }
      if (difficultyFilter !== 'all' && p.difficulty !== difficultyFilter) {
        return false;
      }
      if (topicFilter !== 'all' && p.striverTopicId !== topicFilter) {
        return false;
      }
      if (platformFilter !== 'all' && p.platform !== platformFilter) {
        return false;
      }
      return true;
    });
  }, [problems, search, difficultyFilter, topicFilter, platformFilter]);

  const getPlayerSolveStatus = (playerId: string, problemId: string) => {
    const s = solves.find((sol) => sol.playerId === playerId && sol.problemId === problemId);
    return s ? s.status : 'Not Solved';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Code2 className="w-6 h-6 text-cyan-400" />
            <span>PROBLEM REPOSITORY</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Official LeetCode & Striver algorithm problems ({filteredProblems.length} available)
          </p>
        </div>

        <button
          onClick={() => onOpenLogModal()}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-glow-green transition-all"
        >
          <Zap className="w-4 h-4 fill-slate-950" />
          <span>Log a Solve</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="p-4 rounded-2xl glass-panel border border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search problems..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* Difficulty */}
        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
        >
          <option value="all">All Difficulties</option>
          <option value="Easy">Easy (1 pt)</option>
          <option value="Medium">Medium (3 pts)</option>
          <option value="Hard">Hard (5 pts)</option>
        </select>

        {/* Topic */}
        <select
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value)}
          className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
        >
          <option value="all">All Roadmap Topics</option>
          {striverTopics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>

        {/* Platform */}
        <select
          value={platformFilter}
          onChange={(e) => setPlatformFilter(e.target.value)}
          className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
        >
          <option value="all">All Platforms</option>
          <option value="LeetCode">LeetCode</option>
          <option value="Codeforces">Codeforces</option>
          <option value="GeeksforGeeks">GeeksforGeeks</option>
        </select>
      </div>

      {/* Problems Table */}
      <div className="overflow-x-auto rounded-2xl glass-panel border border-slate-800 shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800/80 bg-slate-950/70 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
              <th className="py-3.5 px-4">#</th>
              <th className="py-3.5 px-4">Problem Name</th>
              <th className="py-3.5 px-3 text-center">Difficulty</th>
              <th className="py-3.5 px-3 text-center hidden md:table-cell">Topic</th>
              <th className="py-3.5 px-4 text-center">4-Player Status</th>
              <th className="py-3.5 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-xs">
            {filteredProblems.map((prob, idx) => {
              const topic = prob.striverTopicId ? topicMap.get(prob.striverTopicId) : undefined;
              return (
                <tr key={prob.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-slate-500">{idx + 1}</td>
                  <td className="py-3.5 px-4 font-bold text-white whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span>{prob.title}</span>
                      {prob.leetcodeUrl && (
                        <a
                          href={prob.leetcodeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 hover:text-cyan-300"
                          title="Open LeetCode problem"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {prob.striverUrl && (
                        <a
                          href={prob.striverUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-amber-400/80 hover:text-amber-300"
                          title="Open Take U Forward guide"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                        </a>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-center whitespace-nowrap">
                    <DifficultyBadge difficulty={prob.difficulty} />
                  </td>
                  <td className="py-3.5 px-3 text-center text-slate-400 hidden md:table-cell whitespace-nowrap font-mono text-[11px]">
                    {topic ? topic.title : 'General'}
                  </td>
                  <td className="py-3.5 px-4 text-center whitespace-nowrap">
                    <div className="inline-flex items-center gap-3 px-2.5 py-1 rounded-xl bg-slate-900/90 border border-slate-800">
                      {players.map((p) => {
                        const status = getPlayerSolveStatus(p.id, prob.id);
                        return (
                          <div
                            key={p.id}
                            className="flex items-center gap-1"
                            title={`${p.name}: ${status}`}
                          >
                            <span className="text-[9px] font-bold font-mono text-slate-400">{p.name.substring(0, 2)}:</span>
                            <StatusDot status={status} size="sm" />
                          </div>
                        );
                      })}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => onOpenLogModal(prob.id)}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 hover:text-white font-semibold transition-colors"
                    >
                      Log
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
