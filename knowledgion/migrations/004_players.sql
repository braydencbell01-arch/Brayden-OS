create table if not exists players (
  id text primary key,
  token_hash text not null,
  name text not null,
  name_key text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists players_name_key_uidx on players (name_key);
