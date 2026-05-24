import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/types/student";

export async function getAdminProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== "admin") return null;
  return profile as Profile;
}

export async function requireAdmin() {
  const profile = await getAdminProfile();
  if (!profile) redirect("/admin/login");
  return profile;
}

export async function assertAdminApi() {
  const profile = await getAdminProfile();
  if (!profile) {
    throw new Error("Unauthorized");
  }
  return profile;
}
