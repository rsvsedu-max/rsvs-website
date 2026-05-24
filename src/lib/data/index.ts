import { createClient } from "@/lib/supabase/server";
import { normalizeCourse } from "@/lib/utils";
import type {
  Achievement,
  Course,
  CourseMode,
  Faculty,
  GalleryAlbum,
  GalleryImage,
  InstituteInfo,
  Notice,
} from "@/types/database";

export async function getInstituteInfo(): Promise<InstituteInfo | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("institute_info").select("*").eq("id", 1).single();
  return data;
}

export async function getFeaturedCourses(limit = 4): Promise<Course[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("courses")
    .select("*")
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  return (data ?? []).map((row) => normalizeCourse(row as Record<string, unknown>));
}

export async function getCourses(mode?: CourseMode): Promise<Course[]> {
  const supabase = await createClient();
  let query = supabase.from("courses").select("*").order("title");
  if (mode) query = query.eq("mode", mode);
  const { data } = await query;
  return (data ?? []).map((row) => normalizeCourse(row as Record<string, unknown>));
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("courses").select("*").eq("slug", slug).single();
  if (!data) return null;
  return normalizeCourse(data as Record<string, unknown>);
}

export async function getFaculty(): Promise<Faculty[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("faculty").select("*").order("sort_order");
  return data ?? [];
}

export async function getAchievements(): Promise<Achievement[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("achievements").select("*").order("sort_order");
  return data ?? [];
}

export async function getLatestNotices(limit = 5): Promise<Notice[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("notices")
    .select("*")
    .order("published_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}

export async function getAllNotices(): Promise<Notice[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("notices")
    .select("*")
    .order("published_at", { ascending: false });
  return data ?? [];
}

export async function getGalleryAlbums(): Promise<GalleryAlbum[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("gallery_albums")
    .select("*")
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getAlbumBySlug(slug: string): Promise<GalleryAlbum | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("gallery_albums").select("*").eq("slug", slug).single();
  return data;
}

export async function getAlbumImages(albumId: string): Promise<GalleryImage[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("gallery_images")
    .select("*")
    .eq("album_id", albumId)
    .order("sort_order");
  return data ?? [];
}

export async function getCourseSlugs(): Promise<string[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("courses").select("slug");
  return (data ?? []).map((c) => c.slug);
}
