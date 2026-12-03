create table if not exists game_sessions (
  id text primary key,
  token_hash text not null,
  day_key text not null,
  player_name text not null,
  owner_sub text,
  question_ids text not null,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table if not exists game_session_rounds (
  session_id text not null references game_sessions(id) on delete cascade,
  round_index integer not null,
  question_id text not null,
  answer_key text,
  answer text not null default '',
  rarity text not null,
  points integer not null default 0,
  primary key (session_id, round_index)
);

alter table parties add column if not exists host_token_hash text;

alter table party_members add column if not exists player_token_hash text;
