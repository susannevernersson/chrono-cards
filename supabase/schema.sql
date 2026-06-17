create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  deck_id text not null,
  status text not null check (status in ('waiting', 'arranging', 'revealed')),
  created_at timestamptz not null default now(),
  started_at timestamptz,
  revealed_at timestamptz
);

create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  display_name text not null,
  joined_at timestamptz not null default now(),
  is_active boolean not null default true
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  player_id uuid not null references public.players(id) on delete cascade,
  ordered_event_ids text[] not null,
  submitted_at timestamptz not null default now(),
  score jsonb not null,
  unique (room_id, player_id)
);

alter publication supabase_realtime add table public.rooms;
alter publication supabase_realtime add table public.players;
alter publication supabase_realtime add table public.submissions;

alter table public.rooms enable row level security;
alter table public.players enable row level security;
alter table public.submissions enable row level security;

create policy "rooms are readable" on public.rooms for select using (true);
create policy "rooms can be created" on public.rooms for insert with check (true);
create policy "rooms can be updated" on public.rooms for update using (true);

create policy "players are readable" on public.players for select using (true);
create policy "players can join" on public.players for insert with check (true);
create policy "players can update active state" on public.players for update using (true);

create policy "submissions are readable" on public.submissions for select using (true);
create policy "submissions can be created" on public.submissions for insert with check (true);
create policy "submissions can be updated" on public.submissions for update using (true);
