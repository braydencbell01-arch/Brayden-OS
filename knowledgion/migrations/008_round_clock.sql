-- Server-enforced daily round clock + wrong-guess budget.
alter table game_sessions
  add column if not exists round_started_at timestamptz;

alter table game_sessions
  add column if not exists round_wrong_guesses integer not null default 0;

update game_sessions
set round_started_at = coalesce(round_started_at, created_at)
where round_started_at is null;
