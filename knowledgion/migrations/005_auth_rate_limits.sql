-- Tie daily sessions to registered players.
alter table game_sessions add column if not exists player_id text;

create index if not exists game_sessions_player_day_idx
  on game_sessions (player_id, day_key);

-- Shared rate-limit counters across all app instances.
create table if not exists rate_limits (
  bucket_key text primary key,
  hit_count integer not null default 0,
  reset_at timestamptz not null
);
