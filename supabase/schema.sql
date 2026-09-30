-- Saksham Portfolio Supabase setup
-- Run once in Dashboard > SQL Editor > New query.
-- 1) Creates the public "works" bucket for videos + thumbnails.
-- 2) Creates the "projects" table backing /api/projects.

-- Storage bucket (public so <video>/<img> tags can load files directly)
insert into storage.buckets (id, name, public)
values ('works', 'works', true)
on conflict (id) do update set public = true;

-- Public read access on the bucket (uploads go through the backend service key)
create policy "Public read access"
on storage.objects for select
using (bucket_id = 'works');

-- Backend uses the publishable key, so it needs write access too.
-- (Not needed if you switch the backend to the service_role key instead.)
create policy "Backend uploads"
on storage.objects for insert
with check (bucket_id = 'works');

create policy "Backend overwrites"
on storage.objects for update
using (bucket_id = 'works');

create policy "Backend deletes"
on storage.objects for delete
using (bucket_id = 'works');

-- Projects table: one row per work, full project object as JSONB
create table if not exists projects (
  id text primary key,
  data jsonb not null,
  sort integer not null default 0,
  created_at timestamptz not null default now()
);

-- The backend currently runs on the publishable key, so the table needs a policy.
-- (If you upgrade the backend to the service_role key, drop this policy again.)
alter table projects enable row level security;
drop policy if exists "Backend full access" on projects;
create policy "Backend full access" on projects for all using (true) with check (true);
