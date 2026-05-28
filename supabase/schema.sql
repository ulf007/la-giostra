create extension if not exists pgcrypto;

create table if not exists public.managers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  photo_url text,
  dob date,
  nationality text not null default 'Italy',
  current_status text not null default 'unemployed' check (current_status in ('unemployed', 'meme_club', 'external_club')),
  current_external_club text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.clubs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  crest_url text not null,
  primary_color text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.stints (
  id uuid primary key default gen_random_uuid(),
  manager_id uuid not null references public.managers(id) on delete cascade,
  club_id uuid not null references public.clubs(id) on delete cascade,
  start_date date not null,
  end_date date,
  matches integer not null default 0 check (matches >= 0),
  wins integer not null default 0 check (wins >= 0),
  draws integer not null default 0 check (draws >= 0),
  losses integer not null default 0 check (losses >= 0),
  ppg numeric(4, 2) not null default 0 check (ppg >= 0),
  trophies jsonb not null default '[]'::jsonb,
  departure_reason text not null default '',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.rumors (
  id uuid primary key default gen_random_uuid(),
  manager_id uuid not null references public.managers(id) on delete cascade,
  to_club_id uuid not null references public.clubs(id) on delete cascade,
  added_at timestamptz not null default now(),
  source text not null,
  note text not null,
  status text not null default 'active' check (status in ('active', 'confirmed', 'dismissed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.meta (
  id boolean primary key default true check (id),
  last_updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('admin')),
  primary key (user_id, role)
);

alter table public.managers enable row level security;
alter table public.clubs enable row level security;
alter table public.stints enable row level security;
alter table public.rumors enable row level security;
alter table public.meta enable row level security;
alter table public.user_roles enable row level security;

create or replace function public.has_role(role_name text)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = auth.uid()
      and role = role_name
  );
$$;

create policy "public read managers" on public.managers for select using (true);
create policy "public read clubs" on public.clubs for select using (true);
create policy "public read stints" on public.stints for select using (true);
create policy "public read rumors" on public.rumors for select using (true);
create policy "public read meta" on public.meta for select using (true);

create policy "admin write managers" on public.managers for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin write clubs" on public.clubs for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin write stints" on public.stints for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin write rumors" on public.rumors for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admin write meta" on public.meta for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admins read roles" on public.user_roles for select using (public.has_role('admin'));
create policy "admins write roles" on public.user_roles for all using (public.has_role('admin')) with check (public.has_role('admin'));

insert into public.meta (id, last_updated_at)
values (true, now())
on conflict (id) do nothing;
