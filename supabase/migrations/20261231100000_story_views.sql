-- Watch counts for the Reduce-section stories.
-- Public roles have no table access. The Next.js server uses the service role.

create table if not exists public.story_views (
  story_id text primary key,
  views integer not null default 0,
  updated_at timestamptz not null default now(),
  constraint story_views_id_check
    check (story_id in (
      'hair', 'transit', 'clothes', 'lights',
      'standby', 'bottle', 'cooling', 'cooking'
    )),
  constraint story_views_nonnegative check (views >= 0)
);

alter table public.story_views enable row level security;
alter table public.story_views force row level security;

revoke all on table public.story_views from anon, authenticated, public;
grant select, insert, update on table public.story_views to service_role;

insert into public.story_views (story_id)
values
  ('hair'), ('transit'), ('clothes'), ('lights'),
  ('standby'), ('bottle'), ('cooling'), ('cooking')
on conflict (story_id) do nothing;

create or replace function public.increment_story_view(p_story_id text)
returns integer
language plpgsql
security invoker
set search_path = public
as $$
declare
  next_views integer;
begin
  insert into public.story_views (story_id, views, updated_at)
  values (p_story_id, 1, now())
  on conflict (story_id)
  do update set
    views = public.story_views.views + 1,
    updated_at = now()
  returning views into next_views;

  return next_views;
end;
$$;

revoke all on function public.increment_story_view(text) from public, anon, authenticated;
grant execute on function public.increment_story_view(text) to service_role;
