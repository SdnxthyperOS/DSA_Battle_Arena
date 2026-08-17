import { useState, useEffect, useMemo } from 'react';
import { arenaDB } from '../db/db';
import { calculateOverallLeaderboard, calculateWeeklyLeaderboard } from '../lib/leaderboard';
import { getCurrentWeekRange } from '../lib/dateUtils';
import { Player, PlayerId, SolveStatus, ProgrammingLanguage } from '../types';

export function useArenaStore() {
  const [dbState, setDbState] = useState(() => arenaDB.getState());

  useEffect(() => {
    // Initialize Supabase authoritative cloud data sync
    arenaDB.init();

    const unsubscribe = arenaDB.subscribe(() => {
      setDbState({ ...arenaDB.getState() });
    });
    return unsubscribe;
  }, []);

  const striverTotalCount = dbState.striverProblems.length;
  const striverProblemIdSet = useMemo(
    () => new Set(dbState.striverProblems.map((sp) => sp.problemId)),
    [dbState.striverProblems]
  );

  const activePlayer = useMemo(() => {
    return dbState.players.find((p) => p.id === dbState.activePlayerId) || dbState.players[0];
  }, [dbState.players, dbState.activePlayerId]);

  const authenticatedPlayer = useMemo(() => {
    if (!dbState.currentUser?.playerId) return undefined;
    return dbState.players.find((p) => p.id === dbState.currentUser?.playerId);
  }, [dbState.players, dbState.currentUser]);

  const isAuthenticated = Boolean(dbState.currentUser);

  // Calculate current week range
  const currentWeek = useMemo(() => {
    return getCurrentWeekRange(dbState.settings.weekStartDay);
  }, [dbState.settings.weekStartDay]);

  // Calculate previous week range
  const previousWeek = useMemo(() => {
    const prevRef = new Date(currentWeek.start);
    prevRef.setDate(prevRef.getDate() - 7);
    return getCurrentWeekRange(dbState.settings.weekStartDay, prevRef);
  }, [currentWeek.start, dbState.settings.weekStartDay]);

  // Overall Leaderboard (Derived from real Supabase solve records)
  const overallLeaderboard = useMemo(() => {
    return calculateOverallLeaderboard(
      dbState.players,
      dbState.problems,
      dbState.solves,
      striverTotalCount,
      striverProblemIdSet,
      dbState.settings
    );
  }, [dbState.players, dbState.problems, dbState.solves, striverTotalCount, striverProblemIdSet, dbState.settings]);

  // Current Weekly Leaderboard (Derived from real Supabase solve records)
  const weeklyLeaderboard = useMemo(() => {
    return calculateWeeklyLeaderboard(
      dbState.players,
      dbState.problems,
      dbState.solves,
      currentWeek.start,
      currentWeek.end,
      previousWeek.start,
      previousWeek.end,
      striverTotalCount,
      striverProblemIdSet,
      dbState.settings
    );
  }, [
    dbState.players,
    dbState.problems,
    dbState.solves,
    currentWeek.start,
    currentWeek.end,
    previousWeek.start,
    previousWeek.end,
    striverTotalCount,
    striverProblemIdSet,
    dbState.settings,
  ]);

  return {
    state: dbState,
    players: dbState.players,
    activePlayer,
    activePlayerId: dbState.activePlayerId,
    setActivePlayerId: (id: PlayerId) => arenaDB.setActivePlayerId(id),
    authenticatedPlayer,
    currentUser: dbState.currentUser,
    isAuthenticated,
    problems: dbState.problems,
    solves: dbState.solves,
    striverTopics: dbState.striverTopics,
    striverProblems: dbState.striverProblems,
    striverTotalCount,
    striverProblemIdSet,
    weeklyHistory: dbState.weeklyHistory,
    activities: dbState.activities,
    settings: dbState.settings,
    isLoading: dbState.isLoading,
    isSupabaseConnected: dbState.isSupabaseConnected,
    syncError: dbState.syncError,
    lastSyncTime: dbState.lastSyncTime,
    currentWeek,
    overallLeaderboard,
    weeklyLeaderboard,
    // Auth actions
    signIn: async (email: string, pass: string) => arenaDB.signIn(email, pass),
    signUp: async (email: string, pass: string) => arenaDB.signUp(email, pass),
    signOut: async () => arenaDB.signOut(),
    resetPassword: async (email: string) => arenaDB.resetPassword(email),
    claimPlayer: async (playerId: PlayerId, claimCode: string) => arenaDB.claimPlayer(playerId, claimCode),
    // Solve & Mutation actions
    logSolve: async (params: {
      playerId: PlayerId;
      problemId: string;
      language: ProgrammingLanguage;
      status: SolveStatus;
      solvedAt?: string;
      notes?: string;
    }) => arenaDB.logSolve(params),
    toggleRoadmapStatus: async (
      playerId: PlayerId,
      problemId: string,
      newStatus: SolveStatus,
      language?: ProgrammingLanguage
    ) => arenaDB.toggleRoadmapStatus(playerId, problemId, newStatus, language),
    uploadPlayerAvatar: async (playerId: PlayerId, file: File) =>
      arenaDB.uploadPlayerAvatar(playerId, file),
    updatePlayerAvatar: async (playerId: PlayerId, avatarUrl: string | undefined) =>
      arenaDB.updatePlayerAvatar(playerId, avatarUrl),
    updatePlayerProfile: async (playerId: PlayerId, data: Partial<Player>) =>
      arenaDB.updatePlayerProfile(playerId, data),
    updateSettings: async (newSettings: Partial<typeof dbState.settings>) =>
      arenaDB.updateSettings(newSettings),
    resetDemoData: () => arenaDB.resetDemoData(),
    exportDataJSON: () => arenaDB.exportDataJSON(),
    importDataJSON: (json: string) => arenaDB.importDataJSON(json),
    deleteSolve: async (id: string) => arenaDB.deleteSolve(id),
  };
}
