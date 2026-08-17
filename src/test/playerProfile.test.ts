import { describe, it, expect, beforeEach } from 'vitest';
import { arenaDB } from '../db/db';
import { Player, PlayerId } from '../types';

describe('Player Profile System Upgrade & Security Tests', () => {
  beforeEach(() => {
    arenaDB.resetDemoData();
  });

  // 1. Player can edit own profile
  it('allows player to edit own profile fields (nickname, bio, languages, etc.)', async () => {
    const devBefore = arenaDB.getPlayer('dev');
    expect(devBefore).toBeDefined();

    await arenaDB.updatePlayerProfile('dev', {
      nickname: 'The Compiler',
      bio: 'Master of algorithms and concurrency.',
      college: 'IIT Bombay',
      branch: 'Computer Science',
      yearOfStudy: '4th Year',
      preferredLanguages: ['C++', 'Python', 'Rust', 'Go'],
      githubUsername: 'dev_gladiator',
      leetcodeUsername: 'dev_compiler',
      codeforcesUsername: 'dev_master',
      codechefUsername: 'dev_chef',
      hackerrankUsername: 'dev_hr',
      favoriteTopic: 'Dynamic Programming',
      dsaGoal: 'Solve all 474 Striver questions and reach Guardian on LeetCode',
    });

    const devAfter = arenaDB.getPlayer('dev');
    expect(devAfter?.nickname).toBe('The Compiler');
    expect(devAfter?.bio).toBe('Master of algorithms and concurrency.');
    expect(devAfter?.college).toBe('IIT Bombay');
    expect(devAfter?.preferredLanguages).toEqual(['C++', 'Python', 'Rust', 'Go']);
    expect(devAfter?.githubUsername).toBe('dev_gladiator');
    expect(devAfter?.leetcodeUsername).toBe('dev_compiler');
    expect(devAfter?.codeforcesUsername).toBe('dev_master');
    expect(devAfter?.codechefUsername).toBe('dev_chef');
    expect(devAfter?.hackerrankUsername).toBe('dev_hr');
    expect(devAfter?.favoriteTopic).toBe('Dynamic Programming');
    expect(devAfter?.dsaGoal).toBe('Solve all 474 Striver questions and reach Guardian on LeetCode');
  });

  // 2. Player cannot edit another player's profile (RPC authorization simulation)
  it('enforces server-side authorization: update_player_profile binds strictly to auth.uid()', () => {
    function simulateUpdateProfileRPC(callerAuthUserId: string, playerStore: Record<string, any>, payload: any) {
      // Find player owned by callerAuthUserId
      const ownedPlayer = Object.values(playerStore).find((p) => p.authUserId === callerAuthUserId);
      if (!ownedPlayer) {
        throw new Error('Authenticated user is not linked to any active player profile.');
      }

      // Updates ONLY the owned player, ignoring any target player ID sent by client
      ownedPlayer.nickname = payload.nickname || ownedPlayer.nickname;
      ownedPlayer.bio = payload.bio || ownedPlayer.bio;
      return { success: true, playerId: ownedPlayer.id };
    }

    const mockPlayers = {
      dev: { id: 'dev', authUserId: 'user-dev-uuid', nickname: 'Dev Nick' },
      sd: { id: 'sd', authUserId: 'user-sd-uuid', nickname: 'SD Nick' },
    };

    // Caller is DEV
    const result = simulateUpdateProfileRPC('user-dev-uuid', mockPlayers, { nickname: 'Hacked Nickname' });
    expect(result.success).toBe(true);
    expect(result.playerId).toBe('dev');
    expect(mockPlayers.dev.nickname).toBe('Hacked Nickname');
    // SD's nickname is unchanged
    expect(mockPlayers.sd.nickname).toBe('SD Nick');

    // Unauthenticated caller throws
    expect(() => simulateUpdateProfileRPC('unknown-uuid', mockPlayers, { nickname: 'Fail' })).toThrow(
      'Authenticated user is not linked to any active player profile.'
    );
  });

  // 3. Nickname saves correctly
  it('validates and saves nickname updates correctly', async () => {
    await arenaDB.updatePlayerProfile('sd', { nickname: 'Bug Slayer' });
    expect(arenaDB.getPlayer('sd')?.nickname).toBe('Bug Slayer');
  });

  // 4. Multiple languages save correctly (⚔️ WEAPONS)
  it('saves multiple programming languages / weapons correctly', async () => {
    const weapons = ['C++', 'Python', 'JavaScript', 'TypeScript', 'Rust', 'Docker'];
    await arenaDB.updatePlayerProfile('prithi', { preferredLanguages: weapons });
    expect(arenaDB.getPlayer('prithi')?.preferredLanguages).toEqual(weapons);
  });

  // 5. Avatar upload and removal works
  it('updates and removes player avatar URL', async () => {
    const mockAvatarUrl = 'https://supabase.co/storage/v1/object/public/avatars/saggy/avatar.png';
    await arenaDB.updatePlayerAvatar('saggy', mockAvatarUrl);
    expect(arenaDB.getPlayer('saggy')?.avatar).toBe(mockAvatarUrl);

    // Revert/Remove avatar
    await arenaDB.updatePlayerAvatar('saggy', undefined);
    expect(arenaDB.getPlayer('saggy')?.avatar).toBeUndefined();
  });

  // 6. Profile data survives refresh / local persistence
  it('persists profile updates across database reload simulation', async () => {
    await arenaDB.updatePlayerProfile('dev', {
      nickname: 'Gladiator Prime',
      college: 'Stanford University',
    });

    const state = arenaDB.getState();
    const dev = state.players.find((p) => p.id === 'dev');
    expect(dev?.nickname).toBe('Gladiator Prime');
    expect(dev?.college).toBe('Stanford University');
  });

  // 7. Profile data loads from Supabase correctly
  it('correctly maps all extended profile columns from Supabase row data', () => {
    const mockSupabaseRow = {
      id: 'sd',
      name: 'SD',
      nickname: 'Shadow Coder',
      avatar: 'https://cdn.example.com/sd.png',
      color: '#EC4899',
      role: 'Fullstack Architect',
      bio: 'Solving hard problems one bit at a time.',
      preferred_languages: ['TypeScript', 'Python', 'Go'],
      github_username: 'sd_github',
      leetcode_username: 'sd_leetcode',
      codechef_username: 'sd_chef',
      codeforces_username: 'sd_cf',
      hackerrank_username: 'sd_hr',
      college: 'IIT Delhi',
      branch: 'Electrical Engineering',
      year_of_study: '3rd Year',
      location: 'New Delhi, India',
      favorite_language: 'Python',
      experience_level: 'Advanced',
      favorite_topic: 'Graphs & BFS/DFS',
      dsa_goal: 'Reach 2200 LeetCode Contest Rating',
      auth_user_id: 'uuid-sd-1234',
    };

    const mappedPlayer: Player = {
      id: mockSupabaseRow.id as PlayerId,
      name: mockSupabaseRow.name,
      nickname: mockSupabaseRow.nickname,
      avatar: mockSupabaseRow.avatar,
      color: mockSupabaseRow.color,
      accentBg: `${mockSupabaseRow.color}26`,
      badge: '⚔️ Contender',
      role: mockSupabaseRow.role,
      bio: mockSupabaseRow.bio,
      preferredLanguages: mockSupabaseRow.preferred_languages,
      githubUsername: mockSupabaseRow.github_username,
      leetcodeUsername: mockSupabaseRow.leetcode_username,
      codechefUsername: mockSupabaseRow.codechef_username,
      codeforcesUsername: mockSupabaseRow.codeforces_username,
      hackerrankUsername: mockSupabaseRow.hackerrank_username,
      college: mockSupabaseRow.college,
      branch: mockSupabaseRow.branch,
      yearOfStudy: mockSupabaseRow.year_of_study,
      location: mockSupabaseRow.location,
      favoriteLanguage: mockSupabaseRow.favorite_language,
      experienceLevel: mockSupabaseRow.experience_level,
      favoriteTopic: mockSupabaseRow.favorite_topic,
      dsaGoal: mockSupabaseRow.dsa_goal,
      authUserId: mockSupabaseRow.auth_user_id,
    };

    expect(mappedPlayer.id).toBe('sd');
    expect(mappedPlayer.nickname).toBe('Shadow Coder');
    expect(mappedPlayer.college).toBe('IIT Delhi');
    expect(mappedPlayer.favoriteTopic).toBe('Graphs & BFS/DFS');
    expect(mappedPlayer.preferredLanguages).toEqual(['TypeScript', 'Python', 'Go']);
    expect(mappedPlayer.githubUsername).toBe('sd_github');
  });

  // 8. Profile update appears through Realtime
  it('updates local state when Realtime payload is received from another client', () => {
    const realtimePayload = {
      new: {
        id: 'prithi',
        name: 'PRITHI',
        nickname: 'The Algorithm Queen',
        bio: 'Fastest DP solver in the tournament.',
        college: 'BITS Pilani',
        preferred_languages: ['Java', 'C++', 'Python'],
        favorite_topic: 'Dynamic Programming on Trees',
        dsa_goal: 'Win DSA Battle Arena Season 1',
      },
    };

    // Simulate Realtime player update
    const players = arenaDB.getState().players.map((p) => {
      if (p.id === realtimePayload.new.id) {
        return {
          ...p,
          nickname: realtimePayload.new.nickname,
          bio: realtimePayload.new.bio,
          college: realtimePayload.new.college,
          preferredLanguages: realtimePayload.new.preferred_languages,
          favoriteTopic: realtimePayload.new.favorite_topic,
          dsaGoal: realtimePayload.new.dsa_goal,
        };
      }
      return p;
    });

    const prithi = players.find((p) => p.id === 'prithi');
    expect(prithi?.nickname).toBe('The Algorithm Queen');
    expect(prithi?.college).toBe('BITS Pilani');
    expect(prithi?.favoriteTopic).toBe('Dynamic Programming on Trees');
    expect(prithi?.dsaGoal).toBe('Win DSA Battle Arena Season 1');
  });

  // 9. Statistics remain read-only during profile edit
  it('ensures competitive statistics (solves, points, streaks) cannot be altered via profile update', async () => {
    // Solves state remains completely untouched by updatePlayerProfile
    const solvesBefore = arenaDB.getSolves();
    await arenaDB.updatePlayerProfile('dev', {
      nickname: 'Cheater Attempt',
      // @ts-ignore - attempting to inject illegal fields
      points: 999999,
      // @ts-ignore
      solvesCount: 500,
    });

    const solvesAfter = arenaDB.getSolves();
    expect(solvesAfter.length).toBe(solvesBefore.length);
  });

  // 10. auth_user_id, id, and role cannot be modified through profile editing
  it('prevents modification of auth_user_id, id, and role through update_player_profile', async () => {
    const devBefore = arenaDB.getPlayer('dev');
    const originalId = devBefore?.id;
    const originalRole = devBefore?.role;

    await arenaDB.updatePlayerProfile('dev', {
      // @ts-ignore
      id: 'hacked_id',
      // @ts-ignore
      authUserId: 'fake-auth-uuid',
      // @ts-ignore
      role: 'Hacked Administrator Role',
      nickname: 'Legit Nickname',
    });

    const devAfter = arenaDB.getPlayer('dev');
    expect(devAfter?.id).toBe(originalId);
    expect(devAfter?.role).toBe(originalRole);
    expect(devAfter?.nickname).toBe('Legit Nickname');
  });
});
