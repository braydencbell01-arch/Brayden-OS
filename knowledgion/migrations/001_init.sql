create table if not exists answer_stats (
  question_id text not null,
  answer_key text not null,
  count integer not null default 0,
  primary key (question_id, answer_key)
);

create table if not exists daily_scores (
  id bigserial primary key,
  day_key text not null,
  player_name text not null,
  score integer not null,
  answers_json text not null default '[]',
  created_at timestamptz not null default now()
);

create index if not exists daily_scores_day_score_idx
  on daily_scores (day_key, score desc, created_at asc);

create index if not exists daily_scores_alltime_idx
  on daily_scores (score desc, created_at asc);

create table if not exists parties (
  code text primary key,
  host_name text not null,
  status text not null default 'lobby',
  question_ids text not null,
  current_round integer not null default 0,
  phase text not null default 'lobby',
  phase_ends_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists party_members (
  party_code text not null references parties(code) on delete cascade,
  player_name text not null,
  score integer not null default 0,
  joined_at timestamptz not null default now(),
  primary key (party_code, player_name)
);

create table if not exists party_answers (
  party_code text not null,
  round_index integer not null,
  player_name text not null,
  answer text not null,
  rarity text not null,
  points integer not null,
  created_at timestamptz not null default now(),
  primary key (party_code, round_index, player_name)
);
