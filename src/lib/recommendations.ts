import { PlayerId, Problem, Solve, StriverTopic, StriverProblem } from '../types';

export interface Recommendation {
  problem: Problem;
  topicTitle: string;
  reason: string;
  badge: 'Recommended' | 'Level Up' | 'Striver Next' | 'Topic Mastery';
}

export function getPlayerRecommendations(
  playerId: PlayerId,
  players: { id: PlayerId; name: string }[],
  problems: Problem[],
  solves: Solve[],
  striverTopics: StriverTopic[],
  striverProblems: StriverProblem[]
): Recommendation[] {
  const playerSolves = solves.filter((s) => s.playerId === playerId && s.status === 'Solved');
  const solvedProblemIdSet = new Set(playerSolves.map((s) => s.problemId));
  const problemMap = new Map<string, Problem>(problems.map((p) => [p.id, p]));

  // Find solved counts per topic
  const topicProgress = new Map<string, { total: number; solved: number; topic: StriverTopic }>();

  // Initialize topics
  const sortedTopics = [...striverTopics].sort((a, b) => a.orderIndex - b.orderIndex);
  for (const t of sortedTopics) {
    topicProgress.set(t.id, { total: 0, solved: 0, topic: t });
  }

  // Count problems per topic
  for (const sp of striverProblems) {
    const tp = topicProgress.get(sp.topicId);
    if (tp) {
      tp.total++;
      if (solvedProblemIdSet.has(sp.problemId)) {
        tp.solved++;
      }
    }
  }

  const recommendations: Recommendation[] = [];

  // Strategy 1: Find the earliest incomplete Striver topic
  for (const t of sortedTopics) {
    const tp = topicProgress.get(t.id);
    if (tp && tp.solved < tp.total) {
      // Find uncompleted problems in this topic
      const topicStriverProblems = striverProblems
        .filter((sp) => sp.topicId === t.id && !solvedProblemIdSet.has(sp.problemId))
        .sort((a, b) => a.orderIndex - b.orderIndex);

      for (const sp of topicStriverProblems) {
        const prob = problemMap.get(sp.problemId);
        if (prob) {
          recommendations.push({
            problem: prob,
            topicTitle: t.title,
            reason: `Continue your roadmap progress in ${t.title} (${tp.solved}/${tp.total} completed).`,
            badge: 'Striver Next',
          });
          break;
        }
      }
      if (recommendations.length >= 3) break;
    }
  }

  // Strategy 2: If we need more, find a challenging Medium/Hard problem
  if (recommendations.length < 3) {
    const uncompletedProblems = problems.filter((p) => !solvedProblemIdSet.has(p.id));
    const mediumProblems = uncompletedProblems.filter((p) => p.difficulty === 'Medium');
    const hardProblems = uncompletedProblems.filter((p) => p.difficulty === 'Hard');

    if (mediumProblems.length > 0) {
      const picked = mediumProblems[0];
      recommendations.push({
        problem: picked,
        topicTitle: 'Core Algorithms',
        reason: 'Sharpen your problem-solving depth with a high-yield Medium challenge.',
        badge: 'Level Up',
      });
    }

    if (hardProblems.length > 0 && recommendations.length < 3) {
      const pickedHard = hardProblems[0];
      recommendations.push({
        problem: pickedHard,
        topicTitle: 'Advanced Mastery',
        reason: 'Claim +5 points and boost your rank with this Hard battle challenge.',
        badge: 'Topic Mastery',
      });
    }
  }

  return recommendations;
}
