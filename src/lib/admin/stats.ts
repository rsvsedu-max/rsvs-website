import { createClient } from "@/lib/supabase/server";

export interface AdminKpis {
  totalStudents: number;
  totalCourses: number;
  revenue: number;
  pendingInquiries: number;
  pendingApplications: number;
}

export async function getAdminKpis(): Promise<AdminKpis> {
  const supabase = await createClient();

  const [
    { count: students },
    { count: courses },
    { data: paidPayments },
    { count: inquiries },
    { count: applications },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }).eq("role", "student"),
    supabase.from("courses").select("*", { count: "exact", head: true }),
    supabase.from("payments").select("amount").eq("status", "paid"),
    supabase
      .from("inquiries")
      .select("*", { count: "exact", head: true })
      .in("status", ["open", "replied"]),
    supabase
      .from("registrations")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
  ]);

  const revenue = (paidPayments ?? []).reduce((s, p) => s + Number(p.amount), 0);

  return {
    totalStudents: students ?? 0,
    totalCourses: courses ?? 0,
    revenue,
    pendingInquiries: inquiries ?? 0,
    pendingApplications: applications ?? 0,
  };
}
