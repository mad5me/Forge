create extension if not exists "uuid-ossp";

create table if not exists profiles (
  id uuid primary key default uuid_generate_v4(),
  username text unique not null,
  bio text default '',
  skill_categories text[] not null default '{}',
  credibility_score numeric(5,2) not null default 0,
  contribution_index numeric(5,2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists skill_progress_nodes (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references profiles(id) on delete cascade,
  skill text not null,
  complexity_score int not null,
  peer_rating numeric(3,2) not null,
  milestone_count int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists projects (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  description text not null,
  media_urls text[] not null,
  skill_category text not null,
  complexity_index int not null,
  status text not null check (status in ('draft','locked','published','archived')),
  immutable_hash text not null,
  published_at timestamptz,
  locked_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_projects_user_status on projects (user_id, status, published_at desc);

create table if not exists feedback_entries (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references projects(id) on delete cascade,
  reviewer_id uuid not null references profiles(id) on delete cascade,
  technical_skill int not null check (technical_skill between 1 and 10),
  clarity int not null check (clarity between 1 and 10),
  originality int not null check (originality between 1 and 10),
  accuracy int check (accuracy between 1 and 10),
  evidence text not null,
  suggestions text not null,
  counterarguments text not null,
  parent_claim text not null,
  created_at timestamptz not null default now()
);

create table if not exists universe_cycles (
  id uuid primary key default uuid_generate_v4(),
  theme text not null,
  start_date date not null,
  end_date date not null,
  canon_selected boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists timeline_nodes (
  id uuid primary key default uuid_generate_v4(),
  cycle_id uuid not null references universe_cycles(id) on delete cascade,
  title text not null,
  node_type text not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists universe_contributions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references profiles(id) on delete cascade,
  cycle_id uuid not null references universe_cycles(id) on delete cascade,
  timeline_node_id uuid not null references timeline_nodes(id) on delete cascade,
  content_url text not null,
  votes int not null default 0,
  is_canon boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists audit_logs (
  id uuid primary key default uuid_generate_v4(),
  actor_id uuid,
  actor_role text not null,
  action text not null,
  payload jsonb,
  created_at timestamptz not null default now()
);
