-- ============ profiles ============
create table public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  username      text unique not null,
  display_name  text,
  avatar_url    text,
  bio           text,
  instagram_url text,
  tiktok_url    text,
  youtube_url   text,
  website_url   text,
  created_at    timestamptz not null default now()
);

-- ============ affiliate_links ============
create table public.affiliate_links (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  affiliate_url text not null,
  title         text not null,
  description   text,
  image_url     text,
  category      text,
  clicks_count  integer not null default 0,
  created_at    timestamptz not null default now()
);
create index affiliate_links_user_id_idx on public.affiliate_links(user_id);

-- ============ click_logs (used Phase 2) ============
create table public.click_logs (
  id           uuid primary key default gen_random_uuid(),
  affiliate_id uuid not null references public.affiliate_links(id) on delete cascade,
  clicked_at   timestamptz not null default now(),
  ip_address   text
);

-- ============ profile_visits (used Phase 2) ============
create table public.profile_visits (
  id          uuid primary key default gen_random_uuid(),
  profile_id  uuid not null references public.profiles(id) on delete cascade,
  visited_at  timestamptz not null default now(),
  ip_address  text
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username)
  values (
    new.id,
    lower(split_part(new.email, '@', 1)) || '-' || substr(md5(random()::text), 1, 6)
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles        enable row level security;
alter table public.affiliate_links enable row level security;
alter table public.click_logs      enable row level security;
alter table public.profile_visits  enable row level security;

-- profiles: public read; owner-only write
create policy "profiles public read"   on public.profiles for select using (true);
create policy "profiles owner update"  on public.profiles for update using (auth.uid() = id);

-- affiliate_links: public read (for public showcase); owner-only write
create policy "links public read"   on public.affiliate_links for select using (true);
create policy "links owner insert"  on public.affiliate_links for insert with check (auth.uid() = user_id);
create policy "links owner update"  on public.affiliate_links for update using (auth.uid() = user_id);
create policy "links owner delete"  on public.affiliate_links for delete using (auth.uid() = user_id);

-- click_logs: anyone may insert (Phase 2); only the link owner may read
create policy "clicks public insert" on public.click_logs for insert with check (true);
create policy "clicks owner read"    on public.click_logs for select
  using (exists (select 1 from public.affiliate_links l
                 where l.id = affiliate_id and l.user_id = auth.uid()));

-- profile_visits: anyone may insert (Phase 2); only the profile owner may read
create policy "visits public insert" on public.profile_visits for insert with check (true);
create policy "visits owner read"    on public.profile_visits for select
  using (profile_id = auth.uid());
