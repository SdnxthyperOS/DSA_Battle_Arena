-- ==============================================================================
-- DSA BATTLE ARENA — PRODUCTION AUTH & SECURITY MIGRATION (DAY 0 - IDEMPOTENT)
-- ==============================================================================
-- Safe & fully idempotent migration to be run against an existing Day 0 database.
-- 
-- 1. Alters public.players to add auth_user_id (if not already present).
-- 2. Ensures table UNIQUE(player_id, problem_id) constraint on public.solves.
-- 3. Creates public.player_claim_codes table (RLS enabled, zero public policies).
-- 4. Creates hardened SECURITY DEFINER functions with SET search_path = public, pg_temp.
-- 5. Completely closes direct client write access to public.solves (SELECT only).
-- 6. Enforces that all solve mutations flow through public.log_solve() RPC.
-- 7. Uses DROP POLICY IF EXISTS before every CREATE POLICY for safe re-runs.
-- 8. ZERO data loss / ZERO table drops.
-- ==============================================================================

BEGIN;

-- ==============================================================================
-- 1. ADD auth_user_id AND EXTENDED PROFILE COLUMNS TO PLAYERS TABLE (IDEMPOTENT)
-- ==============================================================================
ALTER TABLE public.players 
ADD COLUMN IF NOT EXISTS auth_user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE SET NULL,
ADD COLUMN IF NOT EXISTS college TEXT,
ADD COLUMN IF NOT EXISTS branch TEXT,
ADD COLUMN IF NOT EXISTS year_of_study TEXT,
ADD COLUMN IF NOT EXISTS location TEXT,
ADD COLUMN IF NOT EXISTS favorite_language TEXT,
ADD COLUMN IF NOT EXISTS experience_level TEXT,
ADD COLUMN IF NOT EXISTS favorite_topic TEXT,
ADD COLUMN IF NOT EXISTS dsa_goal TEXT,
ADD COLUMN IF NOT EXISTS codechef_username TEXT,
ADD COLUMN IF NOT EXISTS codeforces_username TEXT,
ADD COLUMN IF NOT EXISTS hackerrank_username TEXT;

CREATE INDEX IF NOT EXISTS idx_players_auth_user_id ON public.players(auth_user_id);

-- ==============================================================================
-- 2. ENSURE EXPLICIT UNIQUE CONSTRAINT ON (player_id, problem_id)
-- ==============================================================================
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'uq_solves_player_problem'
  ) THEN
    ALTER TABLE public.solves ADD CONSTRAINT uq_solves_player_problem UNIQUE (player_id, problem_id);
  END IF;
END $$;

-- ==============================================================================
-- 3. SECURE SERVER-SIDE CLAIM CODES TABLE (IDEMPOTENT)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.player_claim_codes (
  player_id TEXT PRIMARY KEY REFERENCES public.players(id) ON DELETE CASCADE,
  claim_code TEXT NOT NULL,
  is_claimed BOOLEAN NOT NULL DEFAULT false,
  claimed_at TIMESTAMP WITH TIME ZONE,
  claimed_by UUID REFERENCES auth.users(id)
);

ALTER TABLE public.player_claim_codes ENABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- 4. HELPER FUNCTION: Get current authenticated player_id (Hardened)
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.get_current_player_id()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT id FROM public.players WHERE auth_user_id = auth.uid() LIMIT 1;
$$;

-- ==============================================================================
-- 5. RPC: SECURE ONE-TIME PLAYER CLAIM (Hardened)
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.claim_player(
  p_player_id TEXT,
  p_claim_code TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_user_id UUID;
  v_existing_player TEXT;
  v_stored_code TEXT;
  v_is_claimed BOOLEAN;
  v_target_owner UUID;
BEGIN
  v_user_id := auth.uid();
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required to claim a player account.';
  END IF;

  -- Check if this auth user already owns a player
  SELECT id INTO v_existing_player FROM public.players WHERE auth_user_id = v_user_id;
  IF v_existing_player IS NOT NULL THEN
    RETURN jsonb_build_object(
      'success', true,
      'message', 'User is already linked to player ' || v_existing_player,
      'player_id', v_existing_player
    );
  END IF;

  -- Check target player ownership
  SELECT auth_user_id INTO v_target_owner FROM public.players WHERE id = p_player_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Player ID % not found.', p_player_id;
  END IF;

  IF v_target_owner IS NOT NULL THEN
    RAISE EXCEPTION 'Player % is already claimed by another account.', p_player_id;
  END IF;

  -- Verify One-Time Claim Code
  SELECT claim_code, is_claimed INTO v_stored_code, v_is_claimed
  FROM public.player_claim_codes
  WHERE player_id = p_player_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'No claim code configured for player %.', p_player_id;
  END IF;

  IF v_is_claimed THEN
    RAISE EXCEPTION 'Player % has already been claimed and the claim code is expired.', p_player_id;
  END IF;

  IF v_stored_code <> p_claim_code THEN
    RAISE EXCEPTION 'Invalid claim code provided for player %.', p_player_id;
  END IF;

  -- Mark Code as Expired/Claimed
  UPDATE public.player_claim_codes
  SET
    is_claimed = true,
    claimed_at = NOW(),
    claimed_by = v_user_id
  WHERE player_id = p_player_id;

  -- Assign player ownership
  UPDATE public.players
  SET auth_user_id = v_user_id
  WHERE id = p_player_id;

  RETURN jsonb_build_object(
    'success', true,
    'message', 'Successfully claimed and linked player ' || p_player_id,
    'player_id', p_player_id
  );
END;
$$;

-- ==============================================================================
-- 6. RPC: SECURE PROFILE UPDATER (Hardened)
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.update_player_profile(
  p_name TEXT DEFAULT NULL,
  p_nickname TEXT DEFAULT NULL,
  p_avatar TEXT DEFAULT NULL,
  p_bio TEXT DEFAULT NULL,
  p_preferred_languages TEXT[] DEFAULT NULL,
  p_github_username TEXT DEFAULT NULL,
  p_leetcode_username TEXT DEFAULT NULL,
  p_codechef_username TEXT DEFAULT NULL,
  p_codeforces_username TEXT DEFAULT NULL,
  p_hackerrank_username TEXT DEFAULT NULL,
  p_college TEXT DEFAULT NULL,
  p_branch TEXT DEFAULT NULL,
  p_year_of_study TEXT DEFAULT NULL,
  p_location TEXT DEFAULT NULL,
  p_favorite_language TEXT DEFAULT NULL,
  p_experience_level TEXT DEFAULT NULL,
  p_favorite_topic TEXT DEFAULT NULL,
  p_dsa_goal TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_player_id TEXT;
BEGIN
  -- Strict identity binding: derived exclusively from caller's auth.uid()
  SELECT id INTO v_player_id FROM public.players WHERE auth_user_id = auth.uid();
  IF v_player_id IS NULL THEN
    RAISE EXCEPTION 'Authenticated user is not linked to any active player profile.';
  END IF;

  UPDATE public.players
  SET
    name = COALESCE(p_name, name),
    nickname = COALESCE(p_nickname, nickname),
    avatar = CASE 
      WHEN p_avatar = '__REMOVE__' THEN NULL 
      WHEN p_avatar IS NOT NULL THEN p_avatar 
      ELSE avatar 
    END,
    bio = COALESCE(p_bio, bio),
    preferred_languages = COALESCE(p_preferred_languages, preferred_languages),
    github_username = COALESCE(p_github_username, github_username),
    leetcode_username = COALESCE(p_leetcode_username, leetcode_username),
    codechef_username = COALESCE(p_codechef_username, codechef_username),
    codeforces_username = COALESCE(p_codeforces_username, codeforces_username),
    hackerrank_username = COALESCE(p_hackerrank_username, hackerrank_username),
    college = COALESCE(p_college, college),
    branch = COALESCE(p_branch, branch),
    year_of_study = COALESCE(p_year_of_study, year_of_study),
    location = COALESCE(p_location, location),
    favorite_language = COALESCE(p_favorite_language, favorite_language),
    experience_level = COALESCE(p_experience_level, experience_level),
    favorite_topic = COALESCE(p_favorite_topic, favorite_topic),
    dsa_goal = COALESCE(p_dsa_goal, dsa_goal)
  WHERE id = v_player_id;

  RETURN jsonb_build_object(
    'success', true,
    'message', 'Profile updated successfully.',
    'player_id', v_player_id
  );
END;
$$;

-- ==============================================================================
-- 7. RPC: SECURE SERVER-VALIDATED SOLVE LOGGER (Hardened)
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.log_solve(
  p_problem_id TEXT,
  p_language TEXT,
  p_status TEXT,
  p_notes TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_player_id TEXT;
  v_difficulty TEXT;
  v_problem_title TEXT;
  v_calculated_pts INT := 1;
  v_points_awarded INT := 0;
  v_is_duplicate BOOLEAN := false;
  v_solve_id UUID;
  v_existing_id UUID;
  v_existing_status TEXT;
  v_existing_points INT;
  v_easy_pts INT := 1;
  v_med_pts INT := 3;
  v_hard_pts INT := 5;
  v_settings_val JSONB;
  v_now TIMESTAMP WITH TIME ZONE := NOW();
BEGIN
  -- 1. Validate status input
  IF p_status NOT IN ('Solved', 'Attempted', 'Revisit') THEN
    RAISE EXCEPTION 'Invalid solve status: %. Allowed statuses are: Solved, Attempted, Revisit.', p_status;
  END IF;

  -- 2. Derive player_id strictly from authenticated auth.uid()
  SELECT id INTO v_player_id FROM public.players WHERE auth_user_id = auth.uid();
  IF v_player_id IS NULL THEN
    RAISE EXCEPTION 'Authenticated user is not linked to any active player profile.';
  END IF;

  -- 3. Validate problem existence and fetch difficulty
  SELECT difficulty, title INTO v_difficulty, v_problem_title 
  FROM public.problems 
  WHERE id = p_problem_id;
  
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Problem % does not exist.', p_problem_id;
  END IF;

  -- 4. Load dynamic point settings if present
  SELECT value INTO v_settings_val FROM public.app_settings WHERE key = 'scoring_rules';
  IF v_settings_val IS NOT NULL THEN
    v_easy_pts := COALESCE((v_settings_val->>'easyPoints')::INT, 1);
    v_med_pts := COALESCE((v_settings_val->>'mediumPoints')::INT, 3);
    v_hard_pts := COALESCE((v_settings_val->>'hardPoints')::INT, 5);
  END IF;

  -- 5. Calculate point value for this problem difficulty
  IF v_difficulty = 'Hard' THEN
    v_calculated_pts := v_hard_pts;
  ELSIF v_difficulty = 'Medium' THEN
    v_calculated_pts := v_med_pts;
  ELSE
    v_calculated_pts := v_easy_pts;
  END IF;

  -- 6. Explicit lookup of existing solve record for this (player_id, problem_id)
  SELECT id, status, points INTO v_existing_id, v_existing_status, v_existing_points
  FROM public.solves
  WHERE player_id = v_player_id AND problem_id = p_problem_id
  LIMIT 1;

  -- 7. Evaluate State Transition & Scoring
  IF v_existing_id IS NOT NULL THEN
    -- Record already exists
    IF v_existing_status = 'Solved' THEN
      IF p_status = 'Solved' THEN
        -- Duplicate solve: 0 additional points
        v_is_duplicate := true;
        v_points_awarded := 0;
      ELSE
        -- Solved -> Attempted / Revisit
        v_is_duplicate := false;
        v_points_awarded := 0;
      END IF;
    ELSE
      -- Attempted/Revisit -> Solved
      IF p_status = 'Solved' THEN
        v_is_duplicate := false;
        v_points_awarded := v_calculated_pts;
      ELSE
        v_is_duplicate := false;
        v_points_awarded := 0;
      END IF;
    END IF;

    -- Update existing record in place with server-authoritative NOW()
    UPDATE public.solves
    SET
      language = p_language,
      status = p_status,
      solved_at = v_now,
      notes = COALESCE(p_notes, public.solves.notes),
      points = CASE 
        WHEN p_status = 'Solved' THEN v_calculated_pts 
        ELSE 0 
      END
    WHERE id = v_existing_id
    RETURNING id INTO v_solve_id;

  ELSE
    -- No record exists yet
    IF p_status = 'Solved' THEN
      v_is_duplicate := false;
      v_points_awarded := v_calculated_pts;
    ELSE
      v_is_duplicate := false;
      v_points_awarded := 0;
    END IF;

    -- Insert new record with server-authoritative NOW()
    INSERT INTO public.solves (
      player_id,
      problem_id,
      language,
      status,
      solved_at,
      points,
      notes
    )
    VALUES (
      v_player_id,
      p_problem_id,
      p_language,
      p_status,
      v_now,
      CASE WHEN p_status = 'Solved' THEN v_calculated_pts ELSE 0 END,
      p_notes
    )
    RETURNING id INTO v_solve_id;
  END IF;

  -- 8. Insert activity feed record ONLY on legitimate first-time Solved events
  IF p_status = 'Solved' AND v_points_awarded > 0 THEN
    INSERT INTO public.activity (
      player_id,
      type,
      problem_id,
      points,
      metadata
    )
    VALUES (
      v_player_id,
      'solve',
      p_problem_id,
      v_points_awarded,
      jsonb_build_object('problemTitle', v_problem_title, 'difficulty', v_difficulty)
    );
  END IF;

  RETURN jsonb_build_object(
    'solve_id', v_solve_id,
    'player_id', v_player_id,
    'problem_id', p_problem_id,
    'status', p_status,
    'points_awarded', v_points_awarded,
    'is_duplicate', v_is_duplicate
  );
END;
$$;

-- ==============================================================================
-- 8. GRANT FUNCTION PERMISSIONS
-- ==============================================================================
GRANT EXECUTE ON FUNCTION public.get_current_player_id() TO authenticated, anon;
GRANT EXECUTE ON FUNCTION public.claim_player(TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.update_player_profile(TEXT, TEXT, TEXT, TEXT, TEXT[], TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.log_solve(TEXT, TEXT, TEXT, TEXT) TO authenticated;

-- ==============================================================================
-- 9. STRICT ROW LEVEL SECURITY (RLS) POLICIES (FULLY IDEMPOTENT)
-- ==============================================================================
ALTER TABLE public.players ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.problems ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.striver_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.striver_problems ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.solves ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weekly_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.player_achievements ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- A. PUBLIC READ POLICIES (Idempotent: DROP before CREATE)
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public players view" ON public.players;
CREATE POLICY "Public players view" ON public.players FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public problems view" ON public.problems;
CREATE POLICY "Public problems view" ON public.problems FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public striver_topics view" ON public.striver_topics;
CREATE POLICY "Public striver_topics view" ON public.striver_topics FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public striver_problems view" ON public.striver_problems;
CREATE POLICY "Public striver_problems view" ON public.striver_problems FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public solves view" ON public.solves;
CREATE POLICY "Public solves view" ON public.solves FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public activity view" ON public.activity;
CREATE POLICY "Public activity view" ON public.activity FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public weekly results view" ON public.weekly_results;
CREATE POLICY "Public weekly results view" ON public.weekly_results FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public app_settings view" ON public.app_settings;
CREATE POLICY "Public app_settings view" ON public.app_settings FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public achievements view" ON public.achievements;
CREATE POLICY "Public achievements view" ON public.achievements FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public player_achievements view" ON public.player_achievements;
CREATE POLICY "Public player_achievements view" ON public.player_achievements FOR SELECT USING (true);

-- ------------------------------------------------------------------------------
-- B. REVOKE DIRECT CLIENT WRITE POLICIES (Solves, Activity, Players, Settings)
-- ------------------------------------------------------------------------------
-- Solves: Direct client INSERT/UPDATE/DELETE is COMPLETELY REVOKED
DROP POLICY IF EXISTS "Players can insert their own solves" ON public.solves;
DROP POLICY IF EXISTS "Players can update their own solves" ON public.solves;
DROP POLICY IF EXISTS "Players can delete their own solves" ON public.solves;
DROP POLICY IF EXISTS "Allow anon insert solves" ON public.solves;
DROP POLICY IF EXISTS "Allow anon update solves" ON public.solves;
DROP POLICY IF EXISTS "Allow anon delete solves" ON public.solves;

-- Activity: Direct client INSERT is COMPLETELY REVOKED
DROP POLICY IF EXISTS "Players can insert their own activity" ON public.activity;
DROP POLICY IF EXISTS "Allow anon insert activity" ON public.activity;

-- Players: Direct client UPDATE is routed via update_player_profile RPC
DROP POLICY IF EXISTS "Players can update their own profile" ON public.players;
DROP POLICY IF EXISTS "Allow anon update players" ON public.players;

-- App Settings: Direct client UPDATE is REVOKED
DROP POLICY IF EXISTS "Allow anon read app_settings" ON public.app_settings;
DROP POLICY IF EXISTS "Allow anon update app_settings" ON public.app_settings;

-- ==============================================================================
-- 10. STORAGE BUCKET RLS POLICIES (avatars bucket - IDEMPOTENT)
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public avatar read" ON storage.objects;
CREATE POLICY "Public avatar read" ON storage.objects
FOR SELECT
USING (bucket_id = 'avatars');

DROP POLICY IF EXISTS "Players can upload own avatar" ON storage.objects;
CREATE POLICY "Players can upload own avatar" ON storage.objects
FOR INSERT
WITH CHECK (
  bucket_id = 'avatars' 
  AND (storage.foldername(name))[1] = public.get_current_player_id()
);

DROP POLICY IF EXISTS "Players can update own avatar" ON storage.objects;
CREATE POLICY "Players can update own avatar" ON storage.objects
FOR UPDATE
USING (
  bucket_id = 'avatars' 
  AND (storage.foldername(name))[1] = public.get_current_player_id()
);

DROP POLICY IF EXISTS "Players can delete own avatar" ON storage.objects;
CREATE POLICY "Players can delete own avatar" ON storage.objects
FOR DELETE
USING (
  bucket_id = 'avatars' 
  AND (storage.foldername(name))[1] = public.get_current_player_id()
);

COMMIT;
