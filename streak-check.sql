-- Why is one person's streak not moving? Username in the app = the part of the email before @ (barain). Read-only.
-- Study day = 3 AM to 3 AM, Tehran time. Rule: day 1-2 any time, day 3-7 more than 180 min, day 8+ more than 300 min.
select ((s.created_at at time zone 'Asia/Tehran') - interval '3 hours')::date as study_day,
       sum(s.duration_minutes) filter (where s.type is distinct from 'manual') as stopwatch_min,
       sum(s.duration_minutes) filter (where s.type = 'manual') as manual_min,
       count(*) as sessions
from public.study_sessions s
join auth.users u on u.id = s.user_id
where u.email ilike 'barain@%'
  and s.created_at > now() - interval '14 days'
group by 1 order by 1 desc;
