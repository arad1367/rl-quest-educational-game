-- Run this in your Supabase SQL Editor

create table if not exists leaderboard (
  id uuid default gen_random_uuid() primary key,
  player_name text not null,
  score integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Index for fast top-score queries
create index if not exists leaderboard_score_idx on leaderboard (score desc);

-- Enable Row Level Security
alter table leaderboard enable row level security;

-- Allow anyone to read the leaderboard (public)
create policy "Anyone can read leaderboard"
  on leaderboard for select
  using (true);

-- Allow anyone to insert a score (public game)
create policy "Anyone can insert score"
  on leaderboard for insert
  with check (
    length(player_name) > 0 and
    length(player_name) <= 20 and
    score >= 0
  );
