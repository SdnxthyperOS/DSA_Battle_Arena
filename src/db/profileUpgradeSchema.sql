-- ==============================================================================
-- DSA BATTLE ARENA — PLAYER PROFILE UPGRADE MIGRATION
-- ==============================================================================
-- 1. Adds new nullable profile fields to public.players table safely (IF NOT EXISTS).
-- 2. Updates update_player_profile SECURITY DEFINER RPC to support all profile fields.
-- 3. Enforces that only the authenticated user (auth.uid() = auth_user_id) can edit their profile.
-- 4. Guarantees immutable fields (id, auth_user_id, role, points, solves) cannot be modified.
-- ==============================================================================

BEGIN;

-- 1. ADD NEW NULLABLE PROFILE COLUMNS SAFELY
ALTER TABLE public.players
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

-- 2. HARDENED & EXTENDED update_player_profile RPC (Role is immutable for players)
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

GRANT EXECUTE ON FUNCTION public.update_player_profile(
  TEXT, TEXT, TEXT, TEXT, TEXT[], TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT
) TO authenticated;

COMMIT;
