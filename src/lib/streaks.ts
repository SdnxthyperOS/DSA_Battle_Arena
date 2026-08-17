import { Solve } from '../types';
import { getCurrentWeekRange } from './dateUtils';

export interface StreakInfo {
  currentStreak: number;
  bestStreak: number;
  lastSolvedDate: string | null;
  weekActivity: { dayName: string; dateStr: string; solved: boolean; count: number }[];
}

/**
 * Normalizes a date into YYYY-MM-DD string.
 */
function normalizeDateStr(d: Date | string): string {
  const date = typeof d === 'string' ? new Date(d) : d;
  return date.toISOString().split('T')[0];
}

/**
 * Calculates current streak and best streak from a list of solves.
 * Only 'Solved' status counts towards streaks.
 */
export function calculateStreak(solves: Solve[], referenceDate: Date = new Date()): StreakInfo {
  const solvedSolves = solves.filter((s) => s.status === 'Solved');

  if (solvedSolves.length === 0) {
    const { start } = getCurrentWeekRange(1, referenceDate);
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const weekActivity = days.map((dayName, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return {
        dayName,
        dateStr: normalizeDateStr(d),
        solved: false,
        count: 0,
      };
    });

    return {
      currentStreak: 0,
      bestStreak: 0,
      lastSolvedDate: null,
      weekActivity,
    };
  }

  // Group solve counts by YYYY-MM-DD
  const dateSolveCounts = new Map<string, number>();
  for (const s of solvedSolves) {
    const dayStr = normalizeDateStr(s.solvedAt);
    dateSolveCounts.set(dayStr, (dateSolveCounts.get(dayStr) || 0) + 1);
  }

  const sortedDates = Array.from(dateSolveCounts.keys()).sort();
  const lastSolvedDate = sortedDates[sortedDates.length - 1];

  // Calculate best streak historically
  let bestStreak = 0;
  let runningStreak = 0;
  let prevTimestamp = 0;

  for (const dateStr of sortedDates) {
    const currentTimestamp = new Date(dateStr + 'T00:00:00Z').getTime();
    if (prevTimestamp === 0) {
      runningStreak = 1;
    } else {
      const diffDays = Math.round((currentTimestamp - prevTimestamp) / 86400000);
      if (diffDays === 1) {
        runningStreak += 1;
      } else if (diffDays > 1) {
        runningStreak = 1;
      }
    }
    if (runningStreak > bestStreak) {
      bestStreak = runningStreak;
    }
    prevTimestamp = currentTimestamp;
  }

  // Calculate current streak relative to referenceDate
  const todayStr = normalizeDateStr(referenceDate);
  const yesterday = new Date(referenceDate);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = normalizeDateStr(yesterday);

  let currentStreak = 0;
  let checkDate = new Date(referenceDate);

  if (dateSolveCounts.has(todayStr)) {
    // Solved today: count today and go backwards
    while (true) {
      const dStr = normalizeDateStr(checkDate);
      if (dateSolveCounts.has(dStr)) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
  } else if (dateSolveCounts.has(yesterdayStr)) {
    // Did not solve today yet, but solved yesterday: streak is alive
    checkDate = new Date(yesterday);
    while (true) {
      const dStr = normalizeDateStr(checkDate);
      if (dateSolveCounts.has(dStr)) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
  } else {
    // Missed yesterday and today
    currentStreak = 0;
  }

  // Calculate week activity (Mon to Sun)
  const { start } = getCurrentWeekRange(1, referenceDate);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weekActivity = days.map((dayName, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const dateStr = normalizeDateStr(d);
    const count = dateSolveCounts.get(dateStr) || 0;
    return {
      dayName,
      dateStr,
      solved: count > 0,
      count,
    };
  });

  return {
    currentStreak,
    bestStreak: Math.max(bestStreak, currentStreak),
    lastSolvedDate,
    weekActivity,
  };
}
