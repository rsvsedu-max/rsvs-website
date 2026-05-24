# RSVS Educational Institute — Public Website

Next.js 15 public website for **RSVS Educational Institute** with TypeScript, Tailwind CSS, and Supabase.

## Features

### Public website
- **Home** — Hero, course highlights, gallery preview, latest notices
- **About** — Institute info, vision/mission, faculty, achievements
- **Courses** — Online / Offline / Career tabs + detail pages
- **Gallery** — Albums and photo grids
- **Notices** — Announcements from Supabase
- **Admission** (`/admission`) — Application form with document upload
- **Contact** — Form + Google Maps embed
- Mobile-first responsive layout with reusable components

### Student Portal (Supabase Auth)
- **Login** `/login` · **Register** `/register` (student accounts)
- **Dashboard** `/dashboard` — Welcome panel, quick stats, shortcuts
- **My Courses** `/dashboard/courses`
- **Study Materials** `/dashboard/materials` — PDF view & download
- **Notices** `/dashboard/notices` (student audience)
- **Profile** `/dashboard/profile`
- **Fees** `/dashboard/fees`

Role-based access: only users with `profiles.role = 'student'` can access `/dashboard/*`.

### Admin Panel (Supabase Auth + RLS)
- **Login** `/admin/login` — `role = 'admin'` only
- **Dashboard** — KPIs (students, courses, revenue, inquiries)
- **Students / Courses / Materials / Notices / Gallery / Fees** — full CRUD
- **Inquiries** — view, reply, mark resolved
- **Applications** — approve / reject admission forms
- **Export** — Excel download for key datasets

Run `supabase/admin-panel.sql` and set `SUPABASE_SERVICE_ROLE_KEY` for creating students.

Promote an admin user:
```sql
update public.profiles set role = 'admin' where email = 'your-admin@email.com';
```

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Supabase database

In the [Supabase SQL Editor](https://supabase.com/dashboard), run the full script:

```
supabase/schema.sql
```

This creates tables, RLS policies, storage bucket, and sample data.

### 4. Student portal database

Run in SQL Editor:

```
supabase/student-portal.sql
```

Then in Supabase **Authentication → Providers**, enable Email. For local dev you may disable “Confirm email”.

After creating a test student at `/register`, add enrollments/fees using `supabase/seed-student-demo.sql` (replace `YOUR_USER_UUID`).

Set **Authentication → URL Configuration** redirect URL to `http://localhost:3000/auth/callback`.

### 5. Google Map (optional)

Update `src/config/site.ts` → `map.embedUrl` with your institute’s Google Maps embed URL.

### 6. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/
    (public)/       # Marketing site
    (auth)/         # login, register
    (dashboard)/    # student portal
  components/       # Reusable UI (layout, portal, etc.)
  config/           # Site metadata & nav
  lib/
    data/           # Supabase data fetching
    supabase/       # Client helpers
  types/            # TypeScript types
supabase/
  schema.sql        # Database schema + seed data
```

## Deploy

Deploy to [Vercel](https://vercel.com) and add the same environment variables in project settings.

## Tech stack

- [Next.js](https://nextjs.org) (App Router)
- [Tailwind CSS](https://tailwindcss.com)
- [Supabase](https://supabase.com)
