git -- =====================================================================
-- Illustrasuite + Geoveld admin: Supabase setup (run once, in the SQL Editor)
-- DRAFT: not yet run against a real project. Try it on a fresh project first.
-- Never put the secret key (sb_secret_...) in any website or admin page.
-- The pages only ever use the project URL + the publishable key (sb_publishable_...).
-- =====================================================================

-- 1. Who is an admin ---------------------------------------------------
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- True only for an admin whose session passed the authenticator-code step (aal2).
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select coalesce((select auth.jwt() ->> 'aal') = 'aal2', false)
     and exists (select 1 from public.admins a where a.user_id = (select auth.uid()));
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- 2. Content tables ----------------------------------------------------
create table public.content_items (
  id uuid primary key default gen_random_uuid(),
  site text not null check (site in ('illustrasuite', 'geoveld')),
  collection text not null check (collection in ('hero', 'services', 'projects', 'clients', 'testimonials', 'approach')),
  data jsonb not null default '{}',                 -- title, description, link, etc.
  status text not null default 'draft' check (status in ('draft', 'published')),
  is_sample boolean not null default false,
  sort int not null default 0,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id)
);
create index on public.content_items (site, collection, sort);

create table public.site_settings (
  site text primary key check (site in ('illustrasuite', 'geoveld')),
  data jsonb not null default '{}'                  -- tagline, email, phone, social links, SEO
);

create table public.media (
  id uuid primary key default gen_random_uuid(),
  site text not null check (site in ('illustrasuite', 'geoveld')),
  path text not null,                               -- file path inside the 'media' bucket
  alt text not null default '',
  width int, height int, bytes int,
  created_at timestamptz not null default now()
);

create table public.revisions (                     -- history, for undo
  id bigint generated always as identity primary key,
  item_id uuid not null,
  data jsonb not null,
  status text not null,
  changed_by uuid,
  changed_at timestamptz not null default now()
);

insert into public.site_settings (site, data) values
  ('illustrasuite', '{"tagline":"Beyond Visuals."}'),
  ('geoveld', '{"tagline":"Precision Grounded. Intelligence Elevated."}')
on conflict do nothing;

-- 3. Triggers: timestamps and revision history -------------------------
create or replace function public.touch() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at = now(); new.updated_by = auth.uid(); return new; end $$;
create trigger t_touch before insert or update on public.content_items
  for each row execute function public.touch();

create or replace function public.log_revision() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.revisions (item_id, data, status, changed_by)
  values (old.id, old.data, old.status, auth.uid());
  return new;
end $$;
create trigger t_revision after update on public.content_items
  for each row execute function public.log_revision();

-- 4. Row Level Security: visitors read published content only ----------
alter table public.admins        enable row level security;
alter table public.content_items enable row level security;
alter table public.site_settings enable row level security;
alter table public.media         enable row level security;
alter table public.revisions     enable row level security;

create policy "read own admin row" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));

create policy "public reads published" on public.content_items
  for select to anon, authenticated using (status = 'published');
create policy "admin manages content" on public.content_items
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "public reads settings" on public.site_settings
  for select to anon, authenticated using (true);
create policy "admin manages settings" on public.site_settings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "public reads media" on public.media
  for select to anon, authenticated using (true);
create policy "admin manages media" on public.media
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "admin reads revisions" on public.revisions
  for select to authenticated using (public.is_admin());

-- 5. Image storage: public to view, admin-only to change ---------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

create policy "public reads media files" on storage.objects
  for select to anon, authenticated using (bucket_id = 'media');
create policy "admin uploads media files" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "admin updates media files" on storage.objects
  for update to authenticated using (bucket_id = 'media' and public.is_admin())
  with check (bucket_id = 'media' and public.is_admin());
create policy "admin deletes media files" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- =====================================================================
-- AFTER RUNNING THIS SCRIPT
-- 1. Authentication > Sign In / Providers: turn OFF "Allow new users to sign up".
-- 2. Authentication > Users: create your own user (email + strong password).
-- 3. Make yourself the admin (replace the email), run:
--      insert into public.admins (user_id)
--      select id from auth.users where email = 'YOUR_EMAIL_HERE';
-- 4. Authentication > MFA: make sure TOTP (authenticator app) is enabled.
-- 5. Settings > API Keys: copy the Project URL and the PUBLISHABLE key only.
--    The browser config (public values) looks like:
--      const SUPABASE_URL = "https://YOUR-PROJECT.supabase.co";
--      const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_...";
-- 6. Keep the SECRET key out of every page and every chat. If it was ever
--    shared, regenerate it in the dashboard.
-- 7. Optional: add a second authenticator device as a backup.
-- =====================================================================
