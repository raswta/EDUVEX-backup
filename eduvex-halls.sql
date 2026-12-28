-- EDUVEX: halls (rooms) + live timer. Safe to run more than once. Paste into Supabase > SQL Editor.

-- 1) headcount per hall (room_counts)
create table if not exists public.room_counts (
  room int primary key,
  n int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.room_counts enable row level security;
drop policy if exists rc_select on public.room_counts;
drop policy if exists rc_insert on public.room_counts;
drop policy if exists rc_update on public.room_counts;
create policy rc_select on public.room_counts for select to authenticated using (true);
create policy rc_insert on public.room_counts for insert to authenticated with check (room between 1 and 12 and n between 0 and 500);
create policy rc_update on public.room_counts for update to authenticated using (true) with check (room between 1 and 12 and n between 0 and 500);

-- 2) live timer (only needed when you turn on flag "live")
create table if not exists public.live_timer (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb,
  updated_at timestamptz not null default now()
);
alter table public.live_timer enable row level security;
drop policy if exists lt_all on public.live_timer;
create policy lt_all on public.live_timer for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 3) checks (read-only): old push cron jobs, and the newest rows of daily_summary per user (streak issue)
select jobid, jobname, schedule, command from cron.job;
select user_id, max(day) as newest_day, count(*) as days from public.daily_summary group by user_id order by newest_day asc limit 20;
