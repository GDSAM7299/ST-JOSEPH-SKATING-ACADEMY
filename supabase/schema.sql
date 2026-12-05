-- St Joseph Sports Academy — Relational Enquiry Schema (PostgreSQL / Supabase)
-- Run this script once in the Supabase SQL Editor.

-- 1. Parent table: Programmes
create table if not exists public.programmes (
  id text primary key,
  name text not null,
  tagline text not null default '',
  age_groups text not null default '',
  schedule text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- Seed academy programmes matching src/data/content.ts
insert into public.programmes (id, name, tagline, age_groups, schedule, sort_order)
values
  ('basketball', 'Basketball', 'Fast, physical, intelligent play', 'Under 10 · Under 13 · Under 16 · Open', 'Mon – Fri · 4:00 PM – 6:00 PM · Sat · 6:00 AM – 8:00 AM', 1),
  ('skating', 'Roller Skating', 'Balance, speed and fearless flow', 'Under 8 · Under 11 · Under 14 · Open', 'Mon – Fri · 4:00 PM – 6:00 PM · Sat · 6:00 AM – 8:00 AM', 2),
  ('football', 'Football', 'Touch, vision and teamwork', 'Under 8 · Under 12 · Under 16', 'Mon – Fri · 4:00 PM – 6:00 PM · Sat · 6:00 AM – 8:00 AM', 3),
  ('athletics', 'Athletics', 'Speed, strength and stamina', 'Under 10 · Under 14 · Open', 'Mon – Fri · 4:00 PM – 6:00 PM · Sat · 6:00 AM – 8:00 AM', 4),
  ('badminton', 'Badminton', 'Lightning footwork, sharper reflexes', 'Under 9 · Under 13 · Open', 'Mon – Fri · 4:00 PM – 6:00 PM · Sat · 6:00 AM – 8:00 AM', 5),
  ('yoga', 'Yoga & Fitness', 'Recovery, flexibility and focus', 'All age groups', 'Mon – Fri · 4:00 PM – 6:00 PM · Sat · 6:00 AM – 8:00 AM', 6),
  ('undecided', 'Not sure yet', 'Guidance on choosing the best sport', 'All age groups', 'Mon – Fri · 4:00 PM – 6:00 PM · Sat · 6:00 AM – 8:00 AM', 7)
on conflict (id) do update
set
  name = excluded.name,
  tagline = excluded.tagline,
  age_groups = excluded.age_groups,
  schedule = excluded.schedule,
  sort_order = excluded.sort_order;

-- 2. Child table: Enquiries (foreign key -> programmes.id)
create table if not exists public.enquiries (
  id bigint primary key,
  reference_code text not null unique,
  programme_id text not null references public.programmes(id) on update cascade on delete restrict,
  parent_name text not null,
  student_name text not null,
  student_age integer not null check (student_age between 3 and 25),
  phone text not null,
  email text not null,
  message text not null default '',
  status text not null default 'new' check (status in ('new', 'contacted', 'trial_scheduled', 'enrolled')),
  email_client_sent boolean not null default false,
  email_user_sent boolean not null default false,
  created_at timestamptz not null default now()
);

-- Drop any legacy identity/sequence defaults so the trigger below handles gap-filling IDs
alter table public.enquiries alter column id drop identity if exists;
alter table public.enquiries alter column id drop default;
alter table public.enquiries alter column reference_code drop default;
drop sequence if exists public.enquiries_ref_seq;

create index if not exists idx_enquiries_created_at on public.enquiries (created_at desc);
create index if not exists idx_enquiries_programme_id on public.enquiries (programme_id);
create index if not exists idx_enquiries_status on public.enquiries (status);

-- 3. Trigger: Assign lowest available sequential `id` and `reference_code` (reuses deleted gaps)
drop trigger if exists trg_assign_enquiry_reference_code on public.enquiries;
drop trigger if exists trg_assign_enquiry_identifiers on public.enquiries;
drop function if exists public.assign_enquiry_reference_code();

create or replace function public.assign_enquiry_identifiers()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_prefix text;
  v_next_id bigint;
  v_next_num integer;
  v_padded text;
begin
  -- Serialize assignment so concurrent inserts never claim the same missing number
  perform pg_advisory_xact_lock(hashtext('enquiries_identifiers_lock'));

  -- Assign lowest missing positive integer for `id` (1, 2, 3, ...)
  if new.id is null then
    with max_id as (
      select coalesce(max(id), 0) as m from public.enquiries
    )
    select min(s.n)
    into v_next_id
    from max_id,
         generate_series(1, max_id.m + 1) as s(n)
    left join public.enquiries e on e.id = s.n
    where e.id is null;

    new.id := v_next_id;
  end if;

  -- Assign lowest missing sequential `reference_code` for the current year
  if coalesce(trim(new.reference_code), '') = '' then
    v_prefix := 'SJSA-' || to_char(now(), 'YYYY') || '-';

    with existing_nums as (
      select substring(reference_code from length(v_prefix) + 1)::integer as num
      from public.enquiries
      where reference_code ~ ('^' || v_prefix || '[0-9]{1,9}$')
    ),
    max_num as (
      select coalesce(max(num), 0) as m from existing_nums
    )
    select min(s.n)
    into v_next_num
    from max_num,
         generate_series(1, max_num.m + 1) as s(n)
    left join existing_nums e on e.num = s.n
    where e.num is null;

    v_padded := case
      when v_next_num < 10000 then lpad(v_next_num::text, 4, '0')
      else v_next_num::text
    end;

    new.reference_code := v_prefix || v_padded;
  end if;

  return new;
end;
$$;

create trigger trg_assign_enquiry_identifiers
  before insert on public.enquiries
  for each row
  execute function public.assign_enquiry_identifiers();

-- 4. Row-Level Security (RLS)
alter table public.programmes enable row level security;
alter table public.enquiries enable row level security;

drop policy if exists "Public read programmes" on public.programmes;
create policy "Public read programmes"
  on public.programmes
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated read enquiries" on public.enquiries;
create policy "Authenticated read enquiries"
  on public.enquiries
  for select
  to authenticated
  using (true);

drop policy if exists "Authenticated update enquiries" on public.enquiries;
create policy "Authenticated update enquiries"
  on public.enquiries
  for update
  to authenticated
  using (true)
  with check (true);

-- 5. Relational Summary View for Admin / SQL reporting
create or replace view public.enquiry_counts_by_programme as
select
  p.id as programme_id,
  p.name as programme_name,
  count(e.id)::integer as total_count,
  count(e.id) filter (where e.status = 'new')::integer as new_count,
  count(e.id) filter (where e.status = 'enrolled')::integer as enrolled_count,
  max(e.created_at) as latest_enquiry_at
from public.programmes p
left join public.enquiries e on e.programme_id = p.id
group by p.id, p.name, p.sort_order
order by p.sort_order;

-- 6. Safe RPC: Submit a new enquiry and return only non-sensitive receipt info
create or replace function public.submit_enquiry(
  p_programme_id text,
  p_parent_name text,
  p_student_name text,
  p_student_age integer,
  p_phone text,
  p_email text,
  p_message text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.enquiries%rowtype;
begin
  if coalesce(trim(p_parent_name), '') = '' then
    raise exception 'Parent name is required';
  end if;
  if coalesce(trim(p_student_name), '') = '' then
    raise exception 'Student name is required';
  end if;
  if p_student_age < 3 or p_student_age > 25 then
    raise exception 'Student age must be between 3 and 25';
  end if;
  if coalesce(trim(p_phone), '') = '' then
    raise exception 'Phone number is required';
  end if;
  if coalesce(trim(p_email), '') = '' then
    raise exception 'Email address is required';
  end if;

  insert into public.enquiries (
    programme_id,
    parent_name,
    student_name,
    student_age,
    phone,
    email,
    message
  )
  values (
    coalesce(nullif(trim(p_programme_id), ''), 'undecided'),
    trim(p_parent_name),
    trim(p_student_name),
    p_student_age,
    trim(p_phone),
    trim(p_email),
    coalesce(trim(p_message), '')
  )
  returning * into v_row;

  return jsonb_build_object(
    'id', v_row.id,
    'reference_code', v_row.reference_code,
    'created_at', v_row.created_at
  );
end;
$$;

-- 7. Safe RPC: Record EmailJS delivery flags for the newly created enquiry
create or replace function public.update_enquiry_email_status(
  p_id bigint,
  p_reference_code text,
  p_client_sent boolean,
  p_user_sent boolean
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.enquiries
  set
    email_client_sent = p_client_sent,
    email_user_sent = p_user_sent
  where id = p_id
    and reference_code = p_reference_code;
end;
$$;

-- 8. Safe RPC: Public aggregate enquiry counter (exposes counts only, no PII)
create or replace function public.get_enquiry_stats()
returns jsonb
language sql
security definer
stable
set search_path = public
as $$
  select jsonb_build_object(
    'total_enquiries', (select count(*)::integer from public.enquiries),
    'today_enquiries', (
      select count(*)::integer
      from public.enquiries
      where created_at >= date_trunc('day', now())
    ),
    'this_month_enquiries', (
      select count(*)::integer
      from public.enquiries
      where created_at >= date_trunc('month', now())
    ),
    'by_programme', coalesce(
      (
        select jsonb_agg(
          jsonb_build_object(
            'id', sub.id,
            'name', sub.name,
            'count', sub.count
          )
          order by sub.sort_order
        )
        from (
          select
            p.id,
            p.name,
            p.sort_order,
            count(e.id)::integer as count
          from public.programmes p
          left join public.enquiries e on e.programme_id = p.id
          group by p.id, p.name, p.sort_order
        ) sub
      ),
      '[]'::jsonb
    )
  );
$$;

grant execute on function public.submit_enquiry(text, text, text, integer, text, text, text) to anon, authenticated;
grant execute on function public.update_enquiry_email_status(bigint, text, boolean, boolean) to anon, authenticated;
grant execute on function public.get_enquiry_stats() to anon, authenticated;
