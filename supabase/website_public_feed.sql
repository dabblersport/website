-- Applied to the Dabbler Supabase project on 2026-12-29 (migration "website_public_feed").
-- Read-only feed for dabbler.pro: upcoming public games and published classes.
-- Sport, time, title and counts only; no names, no profiles, no places.
create or replace function public.website_public_feed()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'games', coalesce((
      select jsonb_agg(g order by g->>'start_at') from (
        select jsonb_build_object(
          'title', e.title,
          'sport', s.sport_key,
          'start_at', e.start_at,
          'count', (select count(*) from game_roster r where r.game_id = gm.id and r.status = 'active' and r.role = 'player'),
          'capacity', e.capacity
        ) g
        from events e
        join games gm on gm.event_id = e.id
        left join sports s on s.id = e.sport_id
        where e.event_type = 'game' and e.listing_visibility = 'public' and not e.is_cancelled
          and e.start_at > now() and e.start_at < now() + interval '14 days'
        order by e.start_at limit 12
      ) x), '[]'::jsonb),
    'classes', coalesce((
      select jsonb_agg(c order by c->>'start_at') from (
        select jsonb_build_object(
          'title', c.title,
          'kind', case when c.course_id is null then 'Class' else 'Course' end,
          'sport', s.sport_key,
          'start_at', c.start_at,
          'length_min', extract(epoch from (c.end_at - c.start_at))::int / 60,
          'spots_left', greatest(c.capacity - (select count(*) from class_bookings b where b.class_id = c.id), 0),
          'price_aed', c.price_aed
        ) c
        from classes c left join sports s on s.id = c.sport_id
        where c.is_published and not c.is_cancelled and c.start_at > now()
        order by c.start_at limit 12
      ) y), '[]'::jsonb),
    'venues', '[]'::jsonb
  );
$$;
revoke all on function public.website_public_feed() from public;
grant execute on function public.website_public_feed() to anon, authenticated;
