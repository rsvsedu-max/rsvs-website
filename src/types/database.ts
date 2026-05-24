export type CourseMode = "online" | "offline" | "career";

export interface Course {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  mode: CourseMode;
  duration: string | null;
  fee: string | null;
  syllabus: string[];
  image_url: string | null;
  featured: boolean;
  created_at: string;
}

export interface Faculty {
  id: string;
  name: string;
  qualification: string | null;
  subject: string | null;
  bio: string | null;
  image_url: string | null;
  sort_order: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string | null;
  year: number | null;
  image_url: string | null;
  sort_order: number;
}

export interface InstituteInfo {
  id: number;
  name: string;
  tagline: string | null;
  about: string;
  vision: string | null;
  mission: string | null;
  established_year: number | null;
  address: string | null;
  phone: string | null;
  email: string | null;
}

export interface GalleryAlbum {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  cover_image: string | null;
  created_at: string;
}

export interface GalleryImage {
  id: string;
  album_id: string;
  url: string;
  caption: string | null;
  sort_order: number;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  published_at: string;
  is_important: boolean;
  attachment_url: string | null;
}

export interface RegistrationInput {
  full_name: string;
  email: string;
  phone: string;
  date_of_birth?: string;
  address?: string;
  course_slug?: string;
  qualification?: string;
  message?: string;
}
