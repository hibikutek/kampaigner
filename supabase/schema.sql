-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES: Information about the user (GM/Player)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  username text unique,
  avatar_url text,
  updated_at timestamp with time zone,
  
  constraint username_length check (char_length(username) >= 3)
);

-- Turn on Row Level Security
alter table public.profiles enable row level security;

-- POLICIES for Profiles
create policy "Public profiles are viewable by everyone."
  on public.profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on public.profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on public.profiles for update
  using ( auth.uid() = id );

-- CAMPAIGNS: The main container for a TTRPG game
create table public.campaigns (
  id uuid default uuid_generate_v4() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  description text,
  system text, -- e.g., "D&D 5e", "Pathfinder"
  image_url text,
  gm_id uuid references public.profiles(id) not null
);

alter table public.campaigns enable row level security;

-- POLICIES for Campaigns
create policy "Campaigns are viewable by everyone."
  on public.campaigns for select
  using ( true );

create policy "Users can create their own campaigns."
  on public.campaigns for insert
  with check ( auth.uid() = gm_id );

create policy "GMs can update their own campaigns."
  on public.campaigns for update
  using ( auth.uid() = gm_id );

create policy "GMs can delete their own campaigns."
  on public.campaigns for delete
  using ( auth.uid() = gm_id );

-- SESSIONS: Individual game sessions logged in a campaign
create table public.sessions (
  id uuid default uuid_generate_v4() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  campaign_id uuid references public.campaigns(id) on delete cascade not null,
  title text not null,
  description text,
  session_date date default CURRENT_DATE,
  play_time_hours numeric(4, 2),
  notes text
);

alter table public.sessions enable row level security;

-- POLICIES for Sessions
create policy "Sessions are viewable by everyone in the campaign."
  on public.sessions for select
  using ( true ); -- TODO: refine this to campaign members later

create policy "GMs can create sessions for their campaigns."
  on public.sessions for insert
  with check ( exists (
    select 1 from public.campaigns
    where id = campaign_id and gm_id = auth.uid()
  ));

create policy "GMs can update sessions for their campaigns."
  on public.sessions for update
  using ( exists (
    select 1 from public.campaigns
    where id = campaign_id and gm_id = auth.uid()
  ));

-- TRIGGER: Auto-create profile on signup
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, username, avatar_url)
  values (new.id, new.raw_user_meta_data ->> 'username', new.raw_user_meta_data ->> 'avatar_url');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
