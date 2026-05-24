-- RSVS Educational Institute — run in Supabase SQL Editor

-- Courses
create type course_mode as enum ('online', 'offline', 'career');

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  short_description text not null,
  description text not null,
  mode course_mode not null default 'offline',
  duration text,
  fee text,
  syllabus jsonb default '[]'::jsonb,
  image_url text,
  featured boolean default false,
  created_at timestamptz default now()
);

-- Faculty
create table if not exists public.faculty (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  qualification text,
  subject text,
  bio text,
  image_url text,
  sort_order int default 0
);

-- Achievements
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  year int,
  image_url text,
  sort_order int default 0
);

-- Institute info (single row)
create table if not exists public.institute_info (
  id int primary key default 1 check (id = 1),
  name text not null,
  tagline text,
  about text not null,
  vision text,
  mission text,
  established_year int,
  address text,
  phone text,
  email text,
  updated_at timestamptz default now()
);

-- Gallery albums
create table if not exists public.gallery_albums (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  cover_image text,
  created_at timestamptz default now()
);

create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  album_id uuid not null references public.gallery_albums(id) on delete cascade,
  url text not null,
  caption text,
  sort_order int default 0
);

-- Notices
create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  published_at timestamptz default now(),
  is_important boolean default false,
  attachment_url text
);

-- Registrations
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  date_of_birth date,
  address text,
  course_slug text,
  qualification text,
  document_urls text[] default '{}',
  message text,
  status text default 'pending',
  created_at timestamptz default now()
);

-- RLS
alter table public.courses enable row level security;
alter table public.faculty enable row level security;
alter table public.achievements enable row level security;
alter table public.institute_info enable row level security;
alter table public.gallery_albums enable row level security;
alter table public.gallery_images enable row level security;
alter table public.notices enable row level security;
alter table public.registrations enable row level security;

create policy "Public read courses" on public.courses for select using (true);
create policy "Public read faculty" on public.faculty for select using (true);
create policy "Public read achievements" on public.achievements for select using (true);
create policy "Public read institute" on public.institute_info for select using (true);
create policy "Public read albums" on public.gallery_albums for select using (true);
create policy "Public read images" on public.gallery_images for select using (true);
create policy "Public read notices" on public.notices for select using (true);
create policy "Anyone can register" on public.registrations for insert with check (true);

-- Storage bucket for registration documents
insert into storage.buckets (id, name, public)
values ('registrations', 'registrations', false)
on conflict (id) do nothing;

create policy "Upload registration docs"
on storage.objects for insert
with check (bucket_id = 'registrations');

create policy "Read own uploads (service)"
on storage.objects for select
using (bucket_id = 'registrations');

-- Seed data
insert into public.institute_info (id, name, tagline, about, vision, mission, established_year, address, phone, email)
values (
  1,
  'RSVS Educational Institute',
  'Empowering minds, shaping futures',
  'RSVS Educational Institute is a premier learning centre dedicated to quality education across academic and professional streams. We combine experienced faculty, modern infrastructure, and student-centric teaching to help learners achieve their goals.',
  'To be a leading educational institution recognised for excellence, innovation, and holistic student development.',
  'To provide accessible, high-quality education through expert faculty, practical learning, and continuous support for every student.',
  2010,
  'RSVS Campus, Main Road, Your City, State – PIN',
  '+91 98765 43210',
  'info@rsvsinstitute.edu.in'
) on conflict (id) do nothing;

insert into public.courses (slug, title, short_description, description, mode, duration, fee, syllabus, featured) values
('foundation-batch', 'Foundation Batch', 'Strong basics for school and competitive exams.', 'Comprehensive foundation programme covering Mathematics, Science, and English with regular assessments and doubt-clearing sessions.', 'offline', '12 months', '₹24,000/year', '["Mathematics","Science","English","Weekly tests"]', true),
('digital-marketing', 'Digital Marketing', 'Online certification in modern marketing skills.', 'Learn SEO, social media, content marketing, and analytics with live projects and industry mentors.', 'online', '6 months', '₹18,500', '["SEO & SEM","Social Media","Content Strategy","Analytics"]', true),
('computer-applications', 'DCA & Computer Applications', 'Practical computer skills for jobs and higher study.', 'Hands-on training in MS Office, typing, internet tools, and basic programming fundamentals.', 'offline', '6 months', '₹12,000', '["MS Office","Internet & Email","Typing","Intro to Programming"]', true),
('career-guidance', 'Career Guidance & Counselling', 'Plan your career path with expert mentors.', 'One-on-one counselling, aptitude assessment, resume building, and interview preparation.', 'career', '3 months', '₹8,000', '["Aptitude test","Career mapping","Resume workshop","Mock interviews"]', true),
('spoken-english', 'Spoken English & Communication', 'Build confidence in English communication.', 'Interactive sessions focused on speaking, listening, grammar, and presentation skills.', 'online', '4 months', '₹9,500', '["Speaking labs","Grammar","Group discussions","Presentations"]', false),
('accounting-tally', 'Accounting & Tally', 'Job-ready accounting with Tally ERP.', 'Practical accounting, GST basics, and Tally ERP training with real-world exercises.', 'offline', '8 months', '₹15,000', '["Financial Accounting","GST","Tally ERP","Practical projects"]', false)
on conflict (slug) do nothing;

insert into public.faculty (name, qualification, subject, bio, sort_order) values
('Dr. Rajesh Verma', 'Ph.D. Mathematics', 'Mathematics', '20+ years teaching experience with focus on competitive exam preparation.', 1),
('Ms. Sunita Sharma', 'M.Sc. Physics', 'Science', 'Passionate educator known for concept clarity and practical demonstrations.', 2),
('Mr. Amit Kumar', 'MBA, Digital Marketing', 'Marketing', 'Industry practitioner mentoring students on live marketing campaigns.', 3),
('Mrs. Priya Singh', 'M.A. English', 'English & Communication', 'Specialises in spoken English and soft skills development.', 4);

insert into public.achievements (title, description, year, sort_order) values
('100% board exam pass rate', 'Our senior batch achieved full pass results with 85% distinction.', 2025, 1),
('State-level science fair winners', 'Students secured top prizes at the regional science exhibition.', 2024, 2),
('Industry partnership programme', 'MoU signed with leading IT firms for internships and placements.', 2024, 3),
('5000+ alumni network', 'Growing community of successful graduates across diverse fields.', 2023, 4);

insert into public.gallery_albums (slug, title, description, cover_image) values
('annual-day-2025', 'Annual Day 2025', 'Celebrations, performances, and prize distribution.', 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80'),
('science-lab', 'Science Lab & Workshops', 'Hands-on experiments and STEM activities.', 'https://images.unsplash.com/photo-1532094349661-1f39a554ff3e?w=800&q=80'),
('campus-life', 'Campus Life', 'Daily life, library, and student activities.', 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80');

insert into public.notices (title, content, is_important, published_at) values
('Admission open for 2026–27 session', 'Applications are now open for all courses. Early applicants receive a 10% fee concession. Visit the registration page to apply.', true, now() - interval '2 days'),
('Holiday notice – Republic Day', 'Institute will remain closed on 26 January. Regular classes resume on 27 January.', false, now() - interval '5 days'),
('Mock test schedule – Foundation Batch', 'Monthly mock tests for Foundation Batch will be held every last Saturday. Check notice board for room allocation.', false, now() - interval '10 days');
