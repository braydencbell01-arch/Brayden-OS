alter table parties
  add column if not exists recent_question_ids text not null default '[]';
