-- Bind leaderboard rows to registered players so renames always cascade.
alter table daily_scores add column if not exists player_id text;

create index if not exists daily_scores_player_id_idx
  on daily_scores (player_id);

-- Prefer one row per player per day when player_id is present.
create unique index if not exists daily_scores_day_player_id_uidx
  on daily_scores (day_key, player_id)
  where player_id is not null;
