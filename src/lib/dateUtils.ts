/**
 * Date and Week utilities for DSA BATTLE ARENA
 */

export function getISOWeekNumber(d: Date = new Date()): { year: number; week: number } {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  // Set to nearest Thursday: current date + 4 - current day number
  // Make Sunday's day number 7
  date.setUTCDate(date.getUTCDate() + 4 - (date.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return { year: date.getUTCFullYear(), week: weekNo };
}

export function getCurrentWeekRange(weekStartDay: 1 | 0 = 1, referenceDate: Date = new Date()): { start: Date; end: Date; weekNumber: number; year: number } {
  const now = new Date(referenceDate);
  const dayOfWeek = now.getDay(); // 0 is Sunday, 1 is Monday, ..., 6 is Saturday
  
  // Calculate difference to reach week start day
  let diffToStart: number;
  if (weekStartDay === 1) { // Monday start
    diffToStart = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  } else { // Sunday start
    diffToStart = -dayOfWeek;
  }

  const start = new Date(now);
  start.setDate(now.getDate() + diffToStart);
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);

  const { year, week } = getISOWeekNumber(start);

  return { start, end, weekNumber: week, year };
}

export function getDaysRemainingInWeek(now: Date = new Date(), weekStartDay: 1 | 0 = 1): number {
  const { end } = getCurrentWeekRange(weekStartDay, now);
  const diffMs = end.getTime() - now.getTime();
  if (diffMs <= 0) return 0;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function formatTimeRemaining(now: Date = new Date(), weekStartDay: 1 | 0 = 1): string {
  const { end } = getCurrentWeekRange(weekStartDay, now);
  const diffMs = Math.max(0, end.getTime() - now.getTime());
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  return `${days}d ${hours}h`;
}

export function formatShortDate(dateStr: string | Date): string {
  const d = typeof dateStr === 'string' ? new Date(dateStr) : dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatWeekRangeDisplay(start: Date, end: Date): string {
  const startStr = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const endStr = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return `${startStr} — ${endStr}`;
}

export function formatRelativeTime(dateStr: string | Date): string {
  const d = typeof dateStr === 'string' ? new Date(dateStr) : dateStr;
  const now = new Date();
  const diffSec = Math.floor((now.getTime() - d.getTime()) / 1000);

  if (diffSec < 60) return 'just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  if (diffSec < 86400 * 7) return `${Math.floor(diffSec / 86400)}d ago`;
  return formatShortDate(d);
}

export function getISODateString(d: Date = new Date()): string {
  return d.toISOString().split('T')[0];
}
