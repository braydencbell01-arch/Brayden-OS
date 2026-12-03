-- Keep one leaderboard entry per player per day to curb spam.
delete from daily_scores
where id not in (
  select max(id) from daily_scores group by day_key, player_name
);

create unique index if not exists daily_scores_day_player_uidx
  on daily_scores (day_key, player_name);
