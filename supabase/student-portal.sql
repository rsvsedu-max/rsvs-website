-- RSVS Student Portal — run after schema.sql

create type user_role as enum ('student', 'admin');

-- Student profiles (linked to Supabase Auth)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  role user_role not null default 'student',
  avatar_url text,
  date_of_birth date,
  address text,
  qualification text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Course enrollments
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  enrolled_at timestamptz default now(),
  status text not null default 'active',
  progress int not null default 0 check (progress >= 0 and progress <= 100),
  unique (student_id, course_id)
);

-- Study materials (PDFs per course)
create table if not exists public.study_materials (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text,
  file_url text not null,
  file_type text not null default 'pdf',
  sort_order int default 0,
  created_at timestamptz default now()
);

-- Student-facing notices (extend public notices)
alter table public.notices
  add column if not exists audience text not null default 'public'
  check (audience in ('public', 'students', 'all'));

-- Fee & payments
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  amount numeric(10, 2) not null,
  due_date date,
  paid_at timestamptz,
  status text not null default 'pending' check (status in ('pending', 'paid', 'overdue')),
  invoice_url text,
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'phone',
    coalesce((new.raw_user_meta_data->>'role')::user_role, 'student')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- RLS
alter table public.profiles enable row level security;
alter table public.enrollments enable row level security;
alter table public.study_materials enable row level security;
alter table public.payments enable row level security;

create policy "Users read own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users update own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Students read own enrollments"
  on public.enrollments for select using (auth.uid() = student_id);

create policy "Students read materials for enrolled courses"
  on public.study_materials for select
  using (
    exists (
      select 1 from public.enrollments e
      where e.student_id = auth.uid()
        and e.course_id = study_materials.course_id
        and e.status = 'active'
    )
  );

drop policy if exists "Public read notices" on public.notices;
create policy "Public read notices"
  on public.notices for select
  using (audience in ('public', 'all'));

create policy "Students read student notices"
  on public.notices for select
  using (audience in ('students', 'all'));

create policy "Students read own payments"
  on public.payments for select using (auth.uid() = student_id);

-- Storage for study materials
insert into storage.buckets (id, name, public)
values ('study-materials', 'study-materials', true)
on conflict (id) do nothing;

create policy "Public read study materials"
on storage.objects for select
using (bucket_id = 'study-materials');

-- Demo seed (replace student_id after creating a test user in Auth)
-- Enrollments/payments are inserted via dashboard seed helper below.

insert into public.notices (title, content, is_important, audience, published_at)
select * from (values
  ('Portal: Mid-term exam schedule'::text, 'Mid-term exams begin 15 March. Download your hall ticket from Study Materials.'::text, true, 'students'::text, now() - interval '1 day'),
  ('Fee reminder – Q1 installment', 'Last date for Q1 fee payment is 31 March. Pay via the Fees section in your portal.', false, 'students', now() - interval '3 days')
) as v(title, content, is_important, audience, published_at)
where not exists (
  select 1 from public.notices n where n.title = v.title and n.audience = 'students'
);

-- Study materials (linked to existing courses by slug)
insert into public.study_materials (course_id, title, description, file_url, sort_order)
select c.id, m.title, m.description, m.file_url, m.sort_order
from public.courses c
cross join (values
  ('foundation-batch', 'Unit 1 – Algebra Notes', 'Chapter 1–3 PDF', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 1),
  ('foundation-batch', 'Science Lab Manual', 'Practical experiments guide', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 2),
  ('digital-marketing', 'SEO Fundamentals', 'Week 1–2 reading material', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 1),
  ('computer-applications', 'MS Office Handbook', 'Word, Excel, PowerPoint basics', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 1)
) as m(slug, title, description, file_url, sort_order)
where c.slug = m.slug
  and not exists (
    select 1 from public.study_materials sm
    where sm.course_id = c.id and sm.title = m.title
  );
