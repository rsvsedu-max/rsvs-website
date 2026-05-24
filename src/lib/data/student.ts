import { createClient } from "@/lib/supabase/server";
import type {
  DashboardStats,
  Enrollment,
  Payment,
  StudentNotice,
  StudyMaterial,
} from "@/types/student";

export async function getStudentEnrollments(studentId: string): Promise<Enrollment[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("enrollments")
    .select(
      `id, student_id, course_id, enrolled_at, status, progress,
       course:courses (id, slug, title, mode, duration, image_url)`
    )
    .eq("student_id", studentId)
    .order("enrolled_at", { ascending: false });

  return (data ?? []) as unknown as Enrollment[];
}

export async function getStudentMaterials(studentId: string): Promise<StudyMaterial[]> {
  const supabase = await createClient();

  const { data: enrollments } = await supabase
    .from("enrollments")
    .select("course_id")
    .eq("student_id", studentId)
    .eq("status", "active");

  const courseIds = (enrollments ?? []).map((e) => e.course_id);
  if (courseIds.length === 0) return [];

  const { data } = await supabase
    .from("study_materials")
    .select(`*, course:courses (title, slug)`)
    .in("course_id", courseIds)
    .order("sort_order");

  return (data ?? []) as unknown as StudyMaterial[];
}

export async function getStudentNotices(): Promise<StudentNotice[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("notices")
    .select("*")
    .in("audience", ["students", "all"])
    .order("published_at", { ascending: false });

  return (data ?? []) as StudentNotice[];
}

export async function getStudentPayments(studentId: string): Promise<Payment[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("payments")
    .select("*")
    .eq("student_id", studentId)
    .order("due_date", { ascending: true });

  return (data ?? []) as Payment[];
}

export async function getDashboardStats(studentId: string): Promise<DashboardStats> {
  const [enrollments, materials, payments, notices] = await Promise.all([
    getStudentEnrollments(studentId),
    getStudentMaterials(studentId),
    getStudentPayments(studentId),
    getStudentNotices(),
  ]);

  const pendingFees = payments
    .filter((p) => p.status === "pending" || p.status === "overdue")
    .reduce((sum, p) => sum + Number(p.amount), 0);

  return {
    enrolledCourses: enrollments.filter((e) => e.status === "active").length,
    materialsCount: materials.length,
    pendingFees,
    unreadNotices: notices.filter((n) => n.is_important).length,
  };
}
