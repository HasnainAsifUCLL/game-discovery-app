-- Liked games per user (work item discover-and-my-games, Story_031).
-- Run this once in the Supabase SQL editor of the project.
-- game_id is kept as text (the app uses String(games.id)), so there is no foreign key to games.

create table if not exists public.liked_games (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  game_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, game_id)
);

alter table public.liked_games enable row level security;

create policy "Users read their own likes"
  on public.liked_games for select
  using (auth.uid() = user_id);

create policy "Users add their own likes"
  on public.liked_games for insert
  with check (auth.uid() = user_id);

create policy "Users remove their own likes"
  on public.liked_games for delete
  using (auth.uid() = user_id);
