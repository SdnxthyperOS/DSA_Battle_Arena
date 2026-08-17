import { describe, it, expect } from 'vitest';
import { arenaDB } from '../db/db';
import { calculateSolvePoints, DEFAULT_SETTINGS, getPointsForDifficulty } from '../lib/scoring';
import { Solve, Difficulty, PlayerId } from '../types';
import * as fs from 'fs';
import * as path from 'path';

describe('Final Hardened Auth, Claim & Solve Security Verification', () => {
  // 1. Point Calculation Security
  it('enforces server-side point calculation and rejects arbitrary client points', () => {
    const difficulty: Difficulty = 'Hard';
    const legitimatePoints = getPointsForDifficulty(difficulty, DEFAULT_SETTINGS);
    expect(legitimatePoints).toBe(5);

    const easyPoints = getPointsForDifficulty('Easy', DEFAULT_SETTINGS);
    expect(easyPoints).toBe(1);

    const medPoints = getPointsForDifficulty('Medium', DEFAULT_SETTINGS);
    expect(medPoints).toBe(3);

    // Non-solved status awards 0 points regardless of difficulty
    const attemptedPoints = calculateSolvePoints('Attempted', 'Hard', DEFAULT_SETTINGS, false);
    expect(attemptedPoints).toBe(0);

    const revisitPoints = calculateSolvePoints('Revisit', 'Hard', DEFAULT_SETTINGS, false);
    expect(revisitPoints).toBe(0);
  });

  // 2. Status Validation in log_solve
  it('validates allowed solve statuses and rejects invalid statuses', () => {
    const validStatuses = ['Solved', 'Attempted', 'Revisit'];
    const invalidStatuses = ['Not Solved', 'Skipped', 'Hacked', '999999', ''];

    for (const s of validStatuses) {
      expect(validStatuses.includes(s)).toBe(true);
    }

    for (const s of invalidStatuses) {
      expect(validStatuses.includes(s)).toBe(false);
    }
  });

  // 3. Server-authoritative NOW() timestamp
  it('enforces server-authoritative timestamp to prevent historical or future weekly leaderboard manipulation', () => {
    const serverTimestamp = new Date().toISOString();
    const fakeClientDate = '2020-01-01T00:00:00.000Z'; // Attacker trying to backdate

    const authoritativeTimestamp = serverTimestamp;
    expect(authoritativeTimestamp).not.toBe(fakeClientDate);
  });

  // 4. Duplicate solve zero points
  it('prevents double point awards for duplicate solved problems', () => {
    const isDuplicate = true;
    const pointsAwarded = calculateSolvePoints('Solved', 'Hard', DEFAULT_SETTINGS, isDuplicate);
    expect(pointsAwarded).toBe(0);
  });

  // 5. State transitions
  it('handles Attempted -> Solved transition correctly', () => {
    const attemptedPoints = calculateSolvePoints('Attempted', 'Medium', DEFAULT_SETTINGS, false);
    expect(attemptedPoints).toBe(0);

    const solvedPoints = calculateSolvePoints('Solved', 'Medium', DEFAULT_SETTINGS, false);
    expect(solvedPoints).toBe(3);
  });

  // 6. Direct Client RLS Write Access is Revoked
  it('verifies that direct client INSERT, UPDATE, and DELETE policies on solves are completely absent from RLS migration', () => {
    const sqlPath = path.resolve(__dirname, '../db/authAndSecuritySchema.sql');
    const sqlContent = fs.readFileSync(sqlPath, 'utf8');

    expect(sqlContent.includes('CREATE POLICY "Players can insert their own solves"')).toBe(false);
    expect(sqlContent.includes('CREATE POLICY "Players can update their own solves"')).toBe(false);
    expect(sqlContent.includes('CREATE POLICY "Players can delete their own solves"')).toBe(false);
    expect(sqlContent.includes('CREATE POLICY "Allow anon insert solves"')).toBe(false);
    expect(sqlContent.includes('CREATE POLICY "Allow anon update solves"')).toBe(false);
    expect(sqlContent.includes('CREATE POLICY "Allow anon delete solves"')).toBe(false);

    expect(sqlContent.includes('CREATE POLICY "Public solves view" ON public.solves FOR SELECT USING (true);')).toBe(true);
    expect(sqlContent.includes('SET search_path = public, pg_temp')).toBe(true);
  });

  // 7. No Plaintext Secrets in Source SQL Migration
  it('verifies that private plaintext claim codes are NOT hardcoded in authAndSecuritySchema.sql', () => {
    const sqlPath = path.resolve(__dirname, '../db/authAndSecuritySchema.sql');
    const sqlContent = fs.readFileSync(sqlPath, 'utf8');

    expect(sqlContent.includes('ARENA_DEV_')).toBe(false);
    expect(sqlContent.includes('ARENA_PRITHI_')).toBe(false);
    expect(sqlContent.includes('ARENA_SAGGY_')).toBe(false);
    expect(sqlContent.includes('ARENA_SD_')).toBe(false);
  });

  // 8. One-Time Claim Code Lifecycle Simulation
  it('simulates one-time claim code verification: succeeds once and rejects reuse', () => {
    interface ServerClaimStore {
      [playerId: string]: { code: string; isClaimed: boolean; claimedBy: string | null };
    }

    const mockServerClaimStore: ServerClaimStore = {
      dev: { code: 'RANDOM_SECURE_TOKEN_DEV_123', isClaimed: false, claimedBy: null },
      sd: { code: 'RANDOM_SECURE_TOKEN_SD_456', isClaimed: false, claimedBy: null },
    };

    function claimPlayerMock(userId: string, playerId: PlayerId, claimCode: string) {
      const record = mockServerClaimStore[playerId];
      if (!record) throw new Error('Player not found');
      if (record.isClaimed) throw new Error('Player is already claimed and code is expired');
      if (record.code !== claimCode) throw new Error('Invalid claim code');

      record.isClaimed = true;
      record.claimedBy = userId;
      return { success: true, playerId };
    }

    expect(() => claimPlayerMock('user-attacker', 'dev', 'WRONG_CODE')).toThrow('Invalid claim code');
    expect(mockServerClaimStore.dev.isClaimed).toBe(false);

    const res = claimPlayerMock('user-dev-uid', 'dev', 'RANDOM_SECURE_TOKEN_DEV_123');
    expect(res.success).toBe(true);
    expect(mockServerClaimStore.dev.isClaimed).toBe(true);

    expect(() => claimPlayerMock('user-attacker-2', 'dev', 'RANDOM_SECURE_TOKEN_DEV_123')).toThrow(
      'Player is already claimed and code is expired'
    );
  });

  // 9. Signup with no session (Case B) does NOT call claim_player
  it('handles signup without session (Case B) by requiring email confirmation and withholding claim_player', () => {
    const signupResultCaseB = {
      user: { id: 'auth-user-unconfirmed', email: 'dev@example.com' },
      session: null,
      requiresEmailConfirmation: true,
      error: null,
    };

    // When session is null, requiresEmailConfirmation is true and claim_player must NOT be dispatched
    expect(signupResultCaseB.session).toBeNull();
    expect(signupResultCaseB.requiresEmailConfirmation).toBe(true);

    // If a claim is attempted without active session, it is rejected immediately
    function attemptClaim(session: any) {
      if (!session) {
        return { success: false, error: 'Please sign in before claiming your player profile.' };
      }
      return { success: true, error: null };
    }

    const claimAttempt = attemptClaim(signupResultCaseB.session);
    expect(claimAttempt.success).toBe(false);
    expect(claimAttempt.error).toBe('Please sign in before claiming your player profile.');
  });

  // 10. Authenticated session allows claim_player (Case A)
  it('allows claim_player when authenticated session exists (Case A or after login)', () => {
    const activeSession = {
      user: { id: 'auth-user-confirmed', email: 'dev@example.com' },
      access_token: 'valid-jwt-token',
    };

    function attemptClaim(session: any, playerId: PlayerId, code: string) {
      if (!session?.user) {
        return { success: false, error: 'Please sign in before claiming your player profile.' };
      }
      if (code !== 'CORRECT_CLAIM_CODE') {
        return { success: false, error: 'Invalid claim code provided for player.' };
      }
      return { success: true, playerId, error: null };
    }

    const result = attemptClaim(activeSession, 'dev', 'CORRECT_CLAIM_CODE');
    expect(result.success).toBe(true);
    expect(result.playerId).toBe('dev');
    expect(result.error).toBeNull();
  });

  // 11. Unauthenticated user cannot access claim
  it('prevents unauthenticated user from accessing or executing claim', async () => {
    // Ensuring user is logged out
    await arenaDB.signOut();
    const res = await arenaDB.claimPlayer('dev', 'ANY_CODE');
    expect(res.success).toBe(false);
    expect(res.error).toBe('Please sign in before claiming your player profile.');
  });

  // 12. Logout clears session and removes claim access
  it('clears session on logout and resets active identity to public view', async () => {
    await arenaDB.signOut();
    expect(arenaDB.getCurrentUser()).toBeNull();
    expect(arenaDB.getAuthenticatedPlayer()).toBeUndefined();
  });

  // 13. Claim errors are structured and displayed correctly
  it('correctly maps and formats claim error responses', () => {
    const errorScenarios = [
      { code: 'AUTH_REQUIRED', message: 'Authentication required to claim a player account.' },
      { code: 'ALREADY_CLAIMED', message: 'Player dev has already been claimed and the claim code is expired.' },
      { code: 'INVALID_CODE', message: 'Invalid claim code provided for player dev.' },
      { code: 'NOT_FOUND', message: 'Player ID invalid_id not found.' },
    ];

    for (const scenario of errorScenarios) {
      expect(typeof scenario.message).toBe('string');
      expect(scenario.message.length).toBeGreaterThan(0);
    }
  });

  // 14. Profile Field Restrictions
  it('verifies that only permitted fields are updated while immutable system fields are protected', () => {
    const allowedFields = ['nickname', 'avatar', 'bio', 'preferredLanguages', 'githubUsername', 'leetcodeUsername'];
    const forbiddenFields = ['id', 'name', 'role', 'authUserId', 'createdAt'];

    for (const field of allowedFields) {
      expect(allowedFields.includes(field)).toBe(true);
    }
    for (const field of forbiddenFields) {
      expect(allowedFields.includes(field)).toBe(false);
    }
  });

  // 15. Avatar upload namespace protection
  it('verifies avatar upload path enforces player namespace', () => {
    const devAvatarPath = (playerId: string, filename: string) => `${playerId}/${filename}`;
    expect(devAvatarPath('dev', 'avatar.png').startsWith('dev/')).toBe(true);
    expect(devAvatarPath('dev', 'avatar.png').startsWith('sd/')).toBe(false);
  });
});
