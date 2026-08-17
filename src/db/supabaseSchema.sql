-- ==============================================================================
-- DSA BATTLE ARENA - PRODUCTION SUPABASE / POSTGRESQL SCHEMA
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PLAYERS TABLE
CREATE TABLE IF NOT EXISTS public.players (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    nickname TEXT,
    avatar TEXT,
    color TEXT DEFAULT '#3B82F6',
    role TEXT,
    bio TEXT,
    preferred_languages TEXT[] DEFAULT ARRAY['C++', 'Python'],
    github_username TEXT,
    leetcode_username TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. STRIVER TOPICS
CREATE TABLE IF NOT EXISTS public.striver_topics (
    id TEXT PRIMARY KEY,
    step_number INT NOT NULL,
    title TEXT NOT NULL,
    subtitle TEXT,
    order_index INT NOT NULL,
    icon TEXT DEFAULT 'Layers'
);

-- 3. PROBLEMS TABLE
CREATE TABLE IF NOT EXISTS public.problems (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    platform TEXT NOT NULL DEFAULT 'LeetCode',
    difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
    leetcode_url TEXT,
    striver_url TEXT,
    striver_topic_id TEXT REFERENCES public.striver_topics(id) ON DELETE SET NULL,
    tags TEXT[] DEFAULT ARRAY[]::TEXT[],
    acceptance_rate TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. STRIVER PROBLEMS MAPPING
CREATE TABLE IF NOT EXISTS public.striver_problems (
    id TEXT PRIMARY KEY,
    topic_id TEXT NOT NULL REFERENCES public.striver_topics(id) ON DELETE CASCADE,
    problem_id TEXT NOT NULL REFERENCES public.problems(id) ON DELETE CASCADE,
    sub_topic TEXT,
    order_index INT NOT NULL
);

-- 5. SOLVES TABLE (With strict uniqueness constraint on player_id + problem_id for 'Solved' status)
CREATE TABLE IF NOT EXISTS public.solves (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    player_id TEXT NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
    problem_id TEXT NOT NULL REFERENCES public.problems(id) ON DELETE CASCADE,
    language TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('Solved', 'Attempted', 'Revisit', 'Not Solved')),
    solved_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    points INT NOT NULL DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Unique index to prevent duplicate scoring per user + problem for solved status
CREATE UNIQUE INDEX IF NOT EXISTS idx_unique_player_problem_solved 
ON public.solves (player_id, problem_id) 
WHERE status = 'Solved';

-- 6. WEEKLY RESULTS ARCHIVE (Immutable weekly history)
CREATE TABLE IF NOT EXISTS public.weekly_results (
    id TEXT PRIMARY KEY,
    week_number INT NOT NULL,
    year INT NOT NULL,
    week_start TIMESTAMP WITH TIME ZONE NOT NULL,
    week_end TIMESTAMP WITH TIME ZONE NOT NULL,
    winner_id TEXT NOT NULL REFERENCES public.players(id),
    rankings JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. ACHIEVEMENTS & PLAYER ACHIEVEMENTS
CREATE TABLE IF NOT EXISTS public.achievements (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL,
    category TEXT NOT NULL,
    rarity TEXT NOT NULL CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')),
    requirement JSONB NOT NULL
);

CREATE TABLE IF NOT EXISTS public.player_achievements (
    player_id TEXT NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
    achievement_id TEXT NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY (player_id, achievement_id)
);

-- 8. ACTIVITY STREAM
CREATE TABLE IF NOT EXISTS public.activity (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    player_id TEXT NOT NULL REFERENCES public.players(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    problem_id TEXT REFERENCES public.problems(id) ON DELETE SET NULL,
    points INT DEFAULT 0,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. APP SETTINGS
CREATE TABLE IF NOT EXISTS public.app_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL
);

-- Row Level Security (RLS) Policies
ALTER TABLE public.players ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.problems ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.solves ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weekly_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity ENABLE ROW LEVEL SECURITY;

-- Read policies (Public for Arena)
CREATE POLICY "Public players view" ON public.players FOR SELECT USING (true);
CREATE POLICY "Public problems view" ON public.problems FOR SELECT USING (true);
CREATE POLICY "Public solves view" ON public.solves FOR SELECT USING (true);
CREATE POLICY "Public weekly results view" ON public.weekly_results FOR SELECT USING (true);
CREATE POLICY "Public activity view" ON public.activity FOR SELECT USING (true);
