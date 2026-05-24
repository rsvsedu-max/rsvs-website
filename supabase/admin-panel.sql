-- RSVS Admin Panel — run after schema.sql + student-portal.sql

-- Helper: check admin role
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Profile email for admin lists
alter table public.profiles add column if not exists email text;

-- Notices: publish toggle
alter table public.notices
  add column if not exists is_published boolean not null default true;

-- Registration application workflow
alter table public.registrations
  drop constraint if exists registrations_status_check;
alter table public.registrations
  add constraint registrations_status_check
  check (status in ('pending', 'approved', 'rejected', 'reviewing'));

-- Contact / inquiries
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'open' check (status in ('open', 'replied', 'resolved')),
  admin_reply text,
  replied_at timestamptz,
  created_at timestamptz default now()
);

alter table public.inquiries enable row level security;

create policy "Anyone can submit inquiry"
  on public.inquiries for insert
  with check (true);

create policy "Public cannot read inquiries"
  on public.inquiries for select
  using (false);

-- Admin policies (all tables)
create policy "Admin manage profiles"
  on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage courses"
  on public.courses for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage enrollments"
  on public.enrollments for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage study_materials"
  on public.study_materials for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage notices"
  on public.notices for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage gallery_albums"
  on public.gallery_albums for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage gallery_images"
  on public.gallery_images for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage payments"
  on public.payments for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage registrations"
  on public.registrations for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage inquiries"
  on public.inquiries for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage faculty"
  on public.faculty for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage achievements"
  on public.achievements for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin manage institute_info"
  on public.institute_info for all
  using (public.is_admin())
  with check (public.is_admin());

-- Public notices: only published
drop policy if exists "Public read notices" on public.notices;
create policy "Public read notices"
  on public.notices for select
  using (audience in ('public', 'all') and is_published = true);

drop policy if exists "Students read student notices" on public.notices;
create policy "Students read student notices"
  on public.notices for select
  using (audience in ('students', 'all') and is_published = true);

-- Storage: admin upload
create policy "Admin upload study materials"
on storage.objects for insert
with check (bucket_id = 'study-materials' and public.is_admin());

create policy "Admin delete study materials"
on storage.objects for delete
using (bucket_id = 'study-materials' and public.is_admin());

create policy "Admin upload gallery"
on storage.objects for insert
with check (bucket_id = 'gallery' and public.is_admin());

insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

-- Update profile trigger to store email
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'phone',
    new.email,
    coalesce((new.raw_user_meta_data->>'role')::user_role, 'student')
  );
  return new;
end;
$$;

-- Create first admin (replace UUID after signing up in Auth):
-- update public.profiles set role = 'admin' where email = 'admin@rsvs.edu.in';
