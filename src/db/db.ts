import {
  Player,
  Problem,
  StriverTopic,
  StriverProblem,
  Solve,
  WeeklyResult,
  Activity,
  AppSettings,
  PlayerId,
  SolveStatus,
  ProgrammingLanguage,
  Difficulty,
  AuthSessionUser,
} from '../types';
import {
  SEED_PLAYERS,
  SEED_PROBLEMS,
  SEED_STRIVER_TOPICS,
  SEED_STRIVER_PROBLEMS,
  SEED_SOLVES,
  SEED_WEEKLY_HISTORY,
  SEED_ACTIVITIES,
} from './seedData';
import {
  DEFAULT_SETTINGS,
  calculateSolvePoints,
  isProblemAlreadySolvedByPlayer,
  getPointsForDifficulty,
} from '../lib/scoring';
import { getSupabaseClient } from './supabaseClient';
import { RealtimeChannel } from '@supabase/supabase-js';

const STORAGE_KEY = 'dsa_battle_arena_db_v3_full_a2z';

export interface ArenaDatabaseState {
  players: Player[];
  problems: Problem[];
  striverTopics: StriverTopic[];
  striverProblems: StriverProblem[];
  solves: Solve[];
  weeklyHistory: WeeklyResult[];
  activities: Activity[];
  settings: AppSettings;
  activePlayerId: PlayerId;
  currentUser: AuthSessionUser | null;
  isLoading: boolean;
  isSupabaseConnected: boolean;
  lastSyncTime: string | null;
  syncError: string | null;
}

class ArenaDB {
  private state: ArenaDatabaseState;
  private listeners: Set<() => void> = new Set();
  private realtimeChannel: RealtimeChannel | null = null;
  private isInitialized = false;

  constructor() {
    this.state = this.loadInitialState();
  }

  private loadInitialState(): ArenaDatabaseState {
    const fallbackState: ArenaDatabaseState = {
      players: [...SEED_PLAYERS],
      problems: [...SEED_PROBLEMS],
      striverTopics: [...SEED_STRIVER_TOPICS],
      striverProblems: [...SEED_STRIVER_PROBLEMS],
      solves: [...SEED_SOLVES],
      weeklyHistory: [...SEED_WEEKLY_HISTORY],
      activities: [...SEED_ACTIVITIES],
      settings: { ...DEFAULT_SETTINGS },
      activePlayerId: 'dev',
      currentUser: null,
      isLoading: true,
      isSupabaseConnected: false,
      lastSyncTime: null,
      syncError: null,
    };

    try {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed && parsed.players && parsed.problems) {
            return {
              ...fallbackState,
              players: parsed.players || SEED_PLAYERS,
              problems: parsed.problems || SEED_PROBLEMS,
              striverTopics: parsed.striverTopics || SEED_STRIVER_TOPICS,
              striverProblems: parsed.striverProblems || SEED_STRIVER_PROBLEMS,
              solves: parsed.solves || [],
              weeklyHistory: parsed.weeklyHistory || [],
              activities: parsed.activities || [],
              settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
              activePlayerId: parsed.activePlayerId || 'dev',
            };
          }
        }
      }
    } catch (e) {
      console.warn('Failed to parse localStorage cache:', e);
    }

    return fallbackState;
  }

  private saveToStorage(): void {
    try {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            players: this.state.players,
            problems: this.state.problems,
            striverTopics: this.state.striverTopics,
            striverProblems: this.state.striverProblems,
            solves: this.state.solves,
            weeklyHistory: this.state.weeklyHistory,
            activities: this.state.activities,
            settings: this.state.settings,
            activePlayerId: this.state.activePlayerId,
          })
        );
      }
    } catch (e) {
      console.error('Failed to save to localStorage cache:', e);
    }
    this.notify();
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    for (const listener of this.listeners) {
      try {
        listener();
      } catch (err) {
        console.error('Error in ArenaDB listener:', err);
      }
    }
  }

  /**
   * Primary Initialization: Loads authoritative data from Supabase backend
   * and verifies authenticated Supabase Auth session.
   */
  public async init(): Promise<void> {
    if (this.isInitialized) return;
    this.isInitialized = true;

    const supabase = getSupabaseClient();

    if (!supabase) {
      this.state.isLoading = false;
      this.state.isSupabaseConnected = false;
      this.notify();
      return;
    }

    try {
      this.state.isLoading = true;
      this.notify();

      // 1. Check current Supabase Auth Session
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData?.session?.user) {
        const user = sessionData.session.user;
        this.state.currentUser = {
          id: user.id,
          email: user.email,
        };
      }

      // 2. Parallel fetch from Supabase
      const [
        playersRes,
        topicsRes,
        problemsRes,
        striverProblemsRes,
        solvesRes,
        activityRes,
        weeklyRes,
        settingsRes,
      ] = await Promise.all([
        supabase.from('players').select('*'),
        supabase.from('striver_topics').select('*').order('order_index'),
        supabase.from('problems').select('*'),
        supabase.from('striver_problems').select('*').order('order_index'),
        supabase.from('solves').select('*').order('solved_at', { ascending: false }),
        supabase.from('activity').select('*').order('created_at', { ascending: false }).limit(100),
        supabase.from('weekly_results').select('*').order('created_at', { ascending: false }),
        supabase.from('app_settings').select('*'),
      ]);

      if (playersRes.error) throw playersRes.error;
      if (topicsRes.error) throw topicsRes.error;
      if (problemsRes.error) throw problemsRes.error;
      if (striverProblemsRes.error) throw striverProblemsRes.error;

      // 3. Map Players & Authenticated identity
      if (playersRes.data && playersRes.data.length > 0) {
        this.state.players = playersRes.data.map((row: any) => ({
          id: row.id,
          name: row.name,
          nickname: row.nickname || row.name,
          avatar: row.avatar || undefined,
          color: row.color || '#3B82F6',
          accentBg: row.color ? `${row.color}26` : 'rgba(59, 130, 246, 0.15)',
          badge: '⚔️ Contender',
          role: row.role || 'DSA Contender',
          bio: row.bio || '',
          preferredLanguages: row.preferred_languages || ['C++', 'Python'],
          githubUsername: row.github_username,
          leetcodeUsername: row.leetcode_username,
          codechefUsername: row.codechef_username,
          codeforcesUsername: row.codeforces_username,
          hackerrankUsername: row.hackerrank_username,
          college: row.college,
          branch: row.branch,
          yearOfStudy: row.year_of_study,
          location: row.location,
          favoriteLanguage: row.favorite_language,
          experienceLevel: row.experience_level,
          favoriteTopic: row.favorite_topic,
          dsaGoal: row.dsa_goal,
          authUserId: row.auth_user_id || undefined,
        }));

        // Link authenticated user to their claimed player profile
        if (this.state.currentUser) {
          const matchedPlayer = this.state.players.find(
            (p) => p.authUserId === this.state.currentUser?.id
          );
          if (matchedPlayer) {
            this.state.currentUser.playerId = matchedPlayer.id;
            this.state.activePlayerId = matchedPlayer.id;
          }
        }
      }

      // 4. Map Topics
      if (topicsRes.data && topicsRes.data.length > 0) {
        this.state.striverTopics = topicsRes.data.map((row: any) => ({
          id: row.id,
          stepNumber: row.step_number,
          title: row.title,
          subtitle: row.subtitle || '',
          orderIndex: row.order_index,
          icon: row.icon || 'Layers',
        }));
      }

      // 5. Map Problems
      if (problemsRes.data && problemsRes.data.length > 0) {
        this.state.problems = problemsRes.data.map((row: any) => ({
          id: row.id,
          title: row.title,
          platform: row.platform || 'LeetCode',
          difficulty: row.difficulty,
          leetcodeUrl: row.leetcode_url || undefined,
          striverUrl: row.striver_url || undefined,
          striverTopicId: row.striver_topic_id || undefined,
          tags: row.tags || [],
          acceptanceRate: row.acceptance_rate || undefined,
        }));
      }

      // 6. Map Striver Problems Junction
      if (striverProblemsRes.data && striverProblemsRes.data.length > 0) {
        this.state.striverProblems = striverProblemsRes.data.map((row: any) => ({
          id: row.id,
          topicId: row.topic_id,
          problemId: row.problem_id,
          subTopic: row.sub_topic || 'Core',
          orderIndex: row.order_index,
        }));
      }

      // 7. Map Solves
      if (solvesRes.data) {
        this.state.solves = solvesRes.data.map((row: any) => ({
          id: row.id,
          playerId: row.player_id,
          problemId: row.problem_id,
          language: row.language || 'C++',
          status: row.status as SolveStatus,
          solvedAt: row.solved_at,
          points: row.points || 0,
          notes: row.notes || undefined,
          createdAt: row.created_at,
        }));
      }

      // 8. Map Activity
      if (activityRes.data) {
        this.state.activities = activityRes.data.map((row: any) => ({
          id: row.id,
          playerId: row.player_id,
          type: row.type || 'solve',
          problemId: row.problem_id || undefined,
          points: row.points || 0,
          metadata: row.metadata || {},
          createdAt: row.created_at,
        }));
      }

      // 9. Map Weekly Results
      if (weeklyRes.data && weeklyRes.data.length > 0) {
        this.state.weeklyHistory = weeklyRes.data.map((row: any) => ({
          id: row.id,
          weekNumber: row.week_number,
          year: row.year,
          weekStart: row.week_start,
          weekEnd: row.week_end,
          winnerId: row.winner_id,
          rankings: row.rankings || [],
        }));
      }

      // 10. Map App Settings
      if (settingsRes.data && settingsRes.data.length > 0) {
        for (const s of settingsRes.data) {
          if (s.key === 'scoring_rules' && s.value) {
            this.state.settings = { ...this.state.settings, ...s.value };
          }
        }
      }

      this.state.isSupabaseConnected = true;
      this.state.isLoading = false;
      this.state.lastSyncTime = new Date().toISOString();
      this.state.syncError = null;

      // 11. Listen for Supabase Auth changes
      supabase.auth.onAuthStateChange(async (event, session) => {
        if (session?.user) {
          this.state.currentUser = {
            id: session.user.id,
            email: session.user.email,
          };
          const matchedPlayer = this.state.players.find(
            (p) => p.authUserId === session.user.id
          );
          if (matchedPlayer) {
            this.state.currentUser.playerId = matchedPlayer.id;
            this.state.activePlayerId = matchedPlayer.id;
          }
        } else {
          this.state.currentUser = null;
        }
        this.notify();
      });

      // 12. Setup Realtime WebSocket Listener
      this.setupRealtime(supabase);

      this.saveToStorage();
    } catch (err: any) {
      console.error('Supabase initialization failed, operating with local engine:', err);
      this.state.isLoading = false;
      this.state.isSupabaseConnected = false;
      this.state.syncError = err?.message || 'Database connection error';
      this.notify();
    }
  }

  /**
   * Sets up Supabase Realtime WebSocket subscriptions.
   */
  private setupRealtime(supabase: any): void {
    if (this.realtimeChannel) {
      supabase.removeChannel(this.realtimeChannel);
    }

    this.realtimeChannel = supabase
      .channel('arena_realtime_feed')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'solves' },
        (payload: any) => {
          this.handleRealtimeSolve(payload);
        }
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'activity' },
        (payload: any) => {
          this.handleRealtimeActivity(payload);
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'players' },
        (payload: any) => {
          this.handleRealtimePlayer(payload);
        }
      )
      .subscribe();
  }

  private handleRealtimeSolve(payload: any): void {
    const { eventType, new: newRow, old: oldRow } = payload;

    if (eventType === 'INSERT' && newRow) {
      const exists = this.state.solves.some((s) => s.id === newRow.id);
      if (!exists) {
        const solve: Solve = {
          id: newRow.id,
          playerId: newRow.player_id,
          problemId: newRow.problem_id,
          language: newRow.language || 'C++',
          status: newRow.status,
          solvedAt: newRow.solved_at,
          points: newRow.points || 0,
          notes: newRow.notes || undefined,
          createdAt: newRow.created_at,
        };
        this.state.solves = [
          solve,
          ...this.state.solves.filter(
            (s) => !(s.playerId === solve.playerId && s.problemId === solve.problemId)
          ),
        ];
        this.saveToStorage();
      }
    } else if (eventType === 'UPDATE' && newRow) {
      this.state.solves = this.state.solves.map((s) => {
        if (
          s.id === newRow.id ||
          (s.playerId === newRow.player_id && s.problemId === newRow.problem_id)
        ) {
          return {
            ...s,
            id: newRow.id,
            language: newRow.language || s.language,
            status: newRow.status || s.status,
            points: newRow.points !== undefined ? newRow.points : s.points,
            notes: newRow.notes !== undefined ? newRow.notes : s.notes,
            solvedAt: newRow.solved_at || s.solvedAt,
          };
        }
        return s;
      });
      this.saveToStorage();
    } else if (eventType === 'DELETE' && oldRow) {
      this.state.solves = this.state.solves.filter((s) => s.id !== oldRow.id);
      this.saveToStorage();
    }
  }

  private handleRealtimeActivity(payload: any): void {
    const { new: newRow } = payload;
    if (newRow && !this.state.activities.some((a) => a.id === newRow.id)) {
      const act: Activity = {
        id: newRow.id,
        playerId: newRow.player_id,
        type: newRow.type || 'solve',
        problemId: newRow.problem_id || undefined,
        points: newRow.points || 0,
        metadata: newRow.metadata || {},
        createdAt: newRow.created_at,
      };
      this.state.activities = [act, ...this.state.activities].slice(0, 100);
      this.saveToStorage();
    }
  }

  private handleRealtimePlayer(payload: any): void {
    const { new: newRow } = payload;
    if (newRow) {
      this.state.players = this.state.players.map((p) => {
        if (p.id === newRow.id) {
          return {
            ...p,
            name: newRow.name || p.name,
            nickname: newRow.nickname || p.nickname,
            avatar: newRow.avatar || undefined,
            color: newRow.color || p.color,
            role: newRow.role || p.role,
            bio: newRow.bio || p.bio,
            preferredLanguages: newRow.preferred_languages || p.preferredLanguages,
            githubUsername: newRow.github_username !== undefined ? newRow.github_username : p.githubUsername,
            leetcodeUsername: newRow.leetcode_username !== undefined ? newRow.leetcode_username : p.leetcodeUsername,
            codechefUsername: newRow.codechef_username !== undefined ? newRow.codechef_username : p.codechefUsername,
            codeforcesUsername: newRow.codeforces_username !== undefined ? newRow.codeforces_username : p.codeforcesUsername,
            hackerrankUsername: newRow.hackerrank_username !== undefined ? newRow.hackerrank_username : p.hackerrankUsername,
            college: newRow.college !== undefined ? newRow.college : p.college,
            branch: newRow.branch !== undefined ? newRow.branch : p.branch,
            yearOfStudy: newRow.year_of_study !== undefined ? newRow.year_of_study : p.yearOfStudy,
            location: newRow.location !== undefined ? newRow.location : p.location,
            favoriteLanguage: newRow.favorite_language !== undefined ? newRow.favorite_language : p.favoriteLanguage,
            experienceLevel: newRow.experience_level !== undefined ? newRow.experience_level : p.experienceLevel,
            favoriteTopic: newRow.favorite_topic !== undefined ? newRow.favorite_topic : p.favoriteTopic,
            dsaGoal: newRow.dsa_goal !== undefined ? newRow.dsa_goal : p.dsaGoal,
            authUserId: newRow.auth_user_id || p.authUserId,
          };
        }
        return p;
      });
      this.saveToStorage();
      this.notify();
    }
  }

  // ==========================================
  // AUTHENTICATION METHODS
  // ==========================================

  public async signIn(email: string, password: string): Promise<{ user: any; error: string | null }> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return { user: null, error: 'Supabase is not configured.' };
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { user: null, error: error.message };
      }

      if (data.user) {
        this.state.currentUser = {
          id: data.user.id,
          email: data.user.email,
        };

        const matchedPlayer = this.state.players.find((p) => p.authUserId === data.user.id);
        if (matchedPlayer) {
          this.state.currentUser.playerId = matchedPlayer.id;
          this.state.activePlayerId = matchedPlayer.id;
        }

        this.notify();
      }

      return { user: data.user, error: null };
    } catch (err: any) {
      return { user: null, error: err?.message || 'Login failed.' };
    }
  }

  public async signUp(
    email: string,
    password: string
  ): Promise<{ user: any; session: any; requiresEmailConfirmation: boolean; error: string | null }> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return { user: null, session: null, requiresEmailConfirmation: false, error: 'Supabase is not configured.' };
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        return { user: null, session: null, requiresEmailConfirmation: false, error: error.message };
      }

      const user = data.user;
      const session = data.session;

      if (session && user) {
        // CASE A: User has active session immediately
        this.state.currentUser = {
          id: user.id,
          email: user.email,
        };
        const matchedPlayer = this.state.players.find((p) => p.authUserId === user.id);
        if (matchedPlayer) {
          this.state.currentUser.playerId = matchedPlayer.id;
          this.state.activePlayerId = matchedPlayer.id;
        }
        this.notify();
        return { user, session, requiresEmailConfirmation: false, error: null };
      } else if (user) {
        // CASE B: Email confirmation required (session is null)
        return { user, session: null, requiresEmailConfirmation: true, error: null };
      }

      return { user: null, session: null, requiresEmailConfirmation: false, error: 'Sign up did not return user data.' };
    } catch (err: any) {
      return { user: null, session: null, requiresEmailConfirmation: false, error: err?.message || 'Sign up failed.' };
    }
  }

  public async signOut(): Promise<void> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn('Sign out error:', err);
      }
    }
    this.state.currentUser = null;
    this.state.activePlayerId = 'dev';
    this.notify();
  }

  public async resetPassword(email: string): Promise<{ error: string | null }> {
    const supabase = getSupabaseClient();
    if (!supabase) return { error: 'Supabase is not configured.' };

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) return { error: error.message };
      return { error: null };
    } catch (err: any) {
      return { error: err?.message || 'Password reset request failed.' };
    }
  }

  public async claimPlayer(
    playerId: PlayerId,
    claimCode: string
  ): Promise<{ success: boolean; error: string | null }> {
    const supabase = getSupabaseClient();
    if (!supabase) return { success: false, error: 'Supabase is not configured.' };

    try {
      // 1. Explicitly verify authenticated session exists
      const { data: sessionData, error: sessionErr } = await supabase.auth.getSession();
      if (sessionErr || !sessionData?.session?.user) {
        return { success: false, error: 'Please sign in before claiming your player profile.' };
      }

      const authUserId = sessionData.session.user.id;

      // 2. Call secure claim_player RPC
      const { data, error } = await supabase.rpc('claim_player', {
        p_player_id: playerId,
        p_claim_code: claimCode.trim(),
      });
      if (error) return { success: false, error: error.message };

      if (this.state.currentUser) {
        this.state.currentUser.playerId = playerId;
      } else {
        this.state.currentUser = {
          id: authUserId,
          email: sessionData.session.user.email,
          playerId,
        };
      }

      this.state.activePlayerId = playerId;
      this.state.players = this.state.players.map((p) =>
        p.id === playerId ? { ...p, authUserId } : p
      );
      this.notify();

      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to claim player.' };
    }
  }

  // Getters
  public getState(): Readonly<ArenaDatabaseState> {
    return this.state;
  }

  public getCurrentUser(): AuthSessionUser | null {
    return this.state.currentUser;
  }

  public getAuthenticatedPlayer(): Player | undefined {
    if (!this.state.currentUser?.playerId) return undefined;
    return this.getPlayer(this.state.currentUser.playerId);
  }

  public getPlayers(): Player[] {
    return this.state.players;
  }

  public getPlayer(id: PlayerId): Player | undefined {
    return this.state.players.find((p) => p.id === id);
  }

  public getActivePlayerId(): PlayerId {
    return this.state.activePlayerId;
  }

  public setActivePlayerId(id: PlayerId): void {
    // In authenticated mode, only allow switching if not locked or during development preview
    this.state.activePlayerId = id;
    this.saveToStorage();
  }

  public getProblems(): Problem[] {
    return this.state.problems;
  }

  public getProblem(id: string): Problem | undefined {
    return this.state.problems.find((p) => p.id === id);
  }

  public getStriverTopics(): StriverTopic[] {
    return this.state.striverTopics;
  }

  public getStriverProblems(): StriverProblem[] {
    return this.state.striverProblems;
  }

  public getSolves(): Solve[] {
    return this.state.solves;
  }

  public getWeeklyHistory(): WeeklyResult[] {
    return this.state.weeklyHistory;
  }

  public getActivities(): Activity[] {
    return this.state.activities;
  }

  public getSettings(): AppSettings {
    return this.state.settings;
  }

  // Mutators & Database Writers

  /**
   * Uploads player avatar to Supabase Storage bucket 'avatars'.
   * Path: avatars/{player_id}/avatar_{timestamp}.{ext} (Protected by Storage RLS).
   */
  public async uploadPlayerAvatar(playerId: PlayerId, file: File): Promise<string | undefined> {
    const supabase = getSupabaseClient();

    if (supabase) {
      try {
        const ext = file.name.split('.').pop() || 'jpg';
        const filePath = `${playerId}/avatar_${Date.now()}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(filePath, file, {
            upsert: true,
            cacheControl: '3600',
          });

        if (uploadError) {
          console.warn('Supabase storage upload error:', uploadError);
          throw uploadError;
        }

        const { data: urlData } = supabase.storage.from('avatars').getPublicUrl(filePath);
        const publicUrl = urlData.publicUrl;

        await this.updatePlayerProfile(playerId, { avatar: publicUrl });
        return publicUrl;
      } catch (err) {
        console.warn('Storage bucket upload failed, using fallback:', err);
      }
    }

    // Fallback: base64
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = reader.result as string;
        await this.updatePlayerProfile(playerId, { avatar: base64 });
        resolve(base64);
      };
      reader.readAsDataURL(file);
    });
  }

  public async updatePlayerAvatar(playerId: PlayerId, avatarUrl: string | undefined): Promise<void> {
    await this.updatePlayerProfile(playerId, { avatar: avatarUrl });
  }

  public async updatePlayerProfile(
    playerId: PlayerId,
    data: Partial<Player>
  ): Promise<{ success: boolean; error: string | null }> {
    // Sanitize data: protect immutable system fields (id, authUserId, role)
    const { id, authUserId, role, ...safeData } = data as any;

    // Update local state immediately (optimistic UI)
    this.state.players = this.state.players.map((p) => {
      if (p.id === playerId) {
        return { ...p, ...safeData };
      }
      return p;
    });
    this.saveToStorage();
    this.notify();

    const supabase = getSupabaseClient();
    if (supabase && this.state.isSupabaseConnected) {
      try {
        const { error } = await supabase.rpc('update_player_profile', {
          p_name: safeData.name || null,
          p_nickname: safeData.nickname || null,
          p_avatar: safeData.avatar === undefined ? null : safeData.avatar === '' || safeData.avatar === null ? '__REMOVE__' : safeData.avatar,
          p_bio: safeData.bio || null,
          p_preferred_languages: safeData.preferredLanguages || null,
          p_github_username: safeData.githubUsername || null,
          p_leetcode_username: safeData.leetcodeUsername || null,
          p_codechef_username: safeData.codechefUsername || null,
          p_codeforces_username: safeData.codeforcesUsername || null,
          p_hackerrank_username: safeData.hackerrankUsername || null,
          p_college: safeData.college || null,
          p_branch: safeData.branch || null,
          p_year_of_study: safeData.yearOfStudy || null,
          p_location: safeData.location || null,
          p_favorite_language: safeData.favoriteLanguage || null,
          p_experience_level: safeData.experienceLevel || null,
          p_favorite_topic: safeData.favoriteTopic || null,
          p_dsa_goal: safeData.dsaGoal || null,
        });

        if (error) {
          console.error('Error updating player profile via RPC:', error);
          return { success: false, error: error.message };
        }
        return { success: true, error: null };
      } catch (e: any) {
        console.error('Failed to sync player update to Supabase:', e);
        return { success: false, error: e?.message || 'Failed to update profile.' };
      }
    }

    return { success: true, error: null };
  }

  public async updateSettings(newSettings: Partial<AppSettings>): Promise<void> {
    this.state.settings = { ...this.state.settings, ...newSettings };

    const problemMap = new Map<string, Problem>(this.state.problems.map((p) => [p.id, p]));
    this.state.solves = this.state.solves.map((s) => {
      if (s.status === 'Solved') {
        const prob = problemMap.get(s.problemId);
        const diff = prob?.difficulty || 'Easy';
        return {
          ...s,
          points: getPointsForDifficulty(diff, this.state.settings),
        };
      }
      return s;
    });

    this.saveToStorage();

    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        await supabase.from('app_settings').upsert({
          key: 'scoring_rules',
          value: {
            easyPoints: this.state.settings.easyPoints,
            mediumPoints: this.state.settings.mediumPoints,
            hardPoints: this.state.settings.hardPoints,
            weekStartDay: this.state.settings.weekStartDay,
          },
        });
      } catch (e) {
        console.error('Error saving app_settings to Supabase:', e);
      }
    }
  }

  /**
   * Logs a problem solve with server-side validation:
   * Calls secure RPC 'log_solve' when Supabase is connected.
   */
  public async logSolve(params: {
    playerId: PlayerId;
    problemId: string;
    language: ProgrammingLanguage;
    status: SolveStatus;
    solvedAt?: string;
    notes?: string;
  }): Promise<{
    solve: Solve;
    pointsAwarded: number;
    isDuplicate: boolean;
  }> {
    const { playerId, problemId, language, status, notes } = params;
    const solvedAt = params.solvedAt || new Date().toISOString();
    const problem = this.getProblem(problemId);
    const difficulty: Difficulty = problem?.difficulty || 'Easy';

    const supabase = getSupabaseClient();

    // 1. If Supabase is connected, call the secure RPC 'log_solve'
    if (supabase && this.state.isSupabaseConnected) {
      try {
        const { data: rpcData, error: rpcError } = await supabase.rpc('log_solve', {
          p_problem_id: problemId,
          p_language: language,
          p_status: status,
          p_notes: notes || null,
        });

        if (rpcError) {
          console.error('Secure log_solve RPC error:', rpcError);
          // If RPC is not created yet or fails with auth, fallback cleanly
          throw new Error(rpcError.message);
        }

        if (rpcData) {
          const solveRecord: Solve = {
            id: rpcData.solve_id || `solve-${Date.now()}`,
            playerId: rpcData.player_id || playerId,
            problemId,
            language,
            status,
            solvedAt,
            points: rpcData.points_awarded || 0,
            notes,
            createdAt: new Date().toISOString(),
          };

          this.state.solves = [
            solveRecord,
            ...this.state.solves.filter(
              (s) => !(s.playerId === solveRecord.playerId && s.problemId === solveRecord.problemId)
            ),
          ];

          if (status === 'Solved' && rpcData.points_awarded > 0) {
            const activity: Activity = {
              id: `act-${Date.now()}`,
              playerId,
              type: 'solve',
              problemId,
              points: rpcData.points_awarded,
              metadata: {
                problemTitle: problem?.title || 'Problem',
                difficulty,
              },
              createdAt: new Date().toISOString(),
            };
            this.state.activities.unshift(activity);
          }

          this.saveToStorage();

          return {
            solve: solveRecord,
            pointsAwarded: rpcData.points_awarded || 0,
            isDuplicate: rpcData.is_duplicate || false,
          };
        }
      } catch (err: any) {
        console.warn('RPC log_solve failed, checking local scoring engine fallback:', err);
      }
    }

    // 2. Local Engine Fallback Calculation
    const isDuplicate = isProblemAlreadySolvedByPlayer(playerId, problemId, this.state.solves);
    const pointsAwarded = calculateSolvePoints(status, difficulty, this.state.settings, isDuplicate);

    const existingIndex = this.state.solves.findIndex(
      (s) => s.playerId === playerId && s.problemId === problemId
    );

    let solveRecord: Solve;

    if (existingIndex >= 0) {
      solveRecord = {
        ...this.state.solves[existingIndex],
        language,
        status,
        solvedAt,
        notes: notes || this.state.solves[existingIndex].notes,
        points: status === 'Solved' ? (isDuplicate ? this.state.solves[existingIndex].points : pointsAwarded) : 0,
      };
      this.state.solves[existingIndex] = solveRecord;
    } else {
      solveRecord = {
        id: `solve-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        playerId,
        problemId,
        language,
        status,
        solvedAt,
        points: pointsAwarded,
        notes,
        createdAt: new Date().toISOString(),
      };
      this.state.solves.unshift(solveRecord);
    }

    if (status === 'Solved' && pointsAwarded > 0) {
      const activity: Activity = {
        id: `act-${Date.now()}`,
        playerId,
        type: 'solve',
        problemId,
        points: pointsAwarded,
        metadata: {
          problemTitle: problem?.title || 'Problem',
          difficulty,
        },
        createdAt: new Date().toISOString(),
      };
      this.state.activities.unshift(activity);
      if (this.state.activities.length > 100) {
        this.state.activities.pop();
      }
    }

    this.saveToStorage();

    return {
      solve: solveRecord,
      pointsAwarded,
      isDuplicate,
    };
  }

  public async toggleRoadmapStatus(
    playerId: PlayerId,
    problemId: string,
    newStatus: SolveStatus,
    language?: ProgrammingLanguage
  ): Promise<void> {
    const player = this.getPlayer(playerId);
    const prefLang = language || player?.preferredLanguages[0] || 'C++';
    await this.logSolve({
      playerId,
      problemId,
      language: prefLang,
      status: newStatus,
      solvedAt: new Date().toISOString(),
    });
  }

  public async deleteSolve(solveId: string): Promise<void> {
    this.state.solves = this.state.solves.filter((s) => s.id !== solveId);
    this.saveToStorage();
  }

  public resetDemoData(): void {
    this.state = {
      players: [...SEED_PLAYERS],
      problems: [...SEED_PROBLEMS],
      striverTopics: [...SEED_STRIVER_TOPICS],
      striverProblems: [...SEED_STRIVER_PROBLEMS],
      solves: [],
      weeklyHistory: [],
      activities: [],
      settings: { ...DEFAULT_SETTINGS },
      activePlayerId: 'dev',
      currentUser: this.state.currentUser,
      isLoading: false,
      isSupabaseConnected: this.state.isSupabaseConnected,
      lastSyncTime: new Date().toISOString(),
      syncError: null,
    };
    this.saveToStorage();
  }

  public exportDataJSON(): string {
    return JSON.stringify(this.state, null, 2);
  }

  public importDataJSON(jsonStr: string): boolean {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed && Array.isArray(parsed.players) && Array.isArray(parsed.problems)) {
        this.state = {
          players: parsed.players,
          problems: parsed.problems,
          striverTopics: parsed.striverTopics || SEED_STRIVER_TOPICS,
          striverProblems: parsed.striverProblems || SEED_STRIVER_PROBLEMS,
          solves: parsed.solves || [],
          weeklyHistory: parsed.weeklyHistory || [],
          activities: parsed.activities || [],
          settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
          activePlayerId: parsed.activePlayerId || 'dev',
          currentUser: this.state.currentUser,
          isLoading: false,
          isSupabaseConnected: this.state.isSupabaseConnected,
          lastSyncTime: new Date().toISOString(),
          syncError: null,
        };
        this.saveToStorage();
        return true;
      }
    } catch (e) {
      console.error('Import failed:', e);
    }
    return false;
  }
}

export const arenaDB = new ArenaDB();
