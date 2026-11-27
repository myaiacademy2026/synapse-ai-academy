-- Synapse — Supabase schema
-- Run this in Supabase SQL Editor (Dashboard → SQL → New query).

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;

-- Each signed-in user can read only their own progress row.
drop policy if exists "Users can read own progress" on public.user_progress;
create policy "Users can read own progress"
  on public.user_progress for select
  to authenticated
  using (auth.uid() = user_id);

-- Each signed-in user can insert their own progress row.
drop policy if exists "Users can insert own progress" on public.user_progress;
create policy "Users can insert own progress"
  on public.user_progress for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Each signed-in user can update only their own progress row.
drop policy if exists "Users can update own progress" on public.user_progress;
create policy "Users can update own progress"
  on public.user_progress for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Keep updated_at fresh automatically.
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists user_progress_updated_at on public.user_progress;
create trigger user_progress_updated_at
  before update on public.user_progress
  for each row execute function public.set_updated_at();

-- Note: enable Email auth in Supabase → Authentication → Providers.
-- If you want instant sign-in without email confirmation, turn OFF
-- "Confirm email" in Authentication → Settings. Otherwise new users
-- must click the confirmation link before they can sign in.
