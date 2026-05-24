import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const DASHBOARD_PREFIX = "/dashboard";
const ADMIN_PREFIX = "/admin";
const STUDENT_AUTH = ["/login", "/register"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { supabase, user, supabaseResponse } = await updateSession(request);

  const isStudentAuth = STUDENT_AUTH.some((r) => pathname === r);
  const isStudentDashboard =
    pathname === DASHBOARD_PREFIX || pathname.startsWith(`${DASHBOARD_PREFIX}/`);
  const isAdminLogin = pathname === "/admin/login";
  const isAdminPanel =
    pathname === ADMIN_PREFIX || (pathname.startsWith(`${ADMIN_PREFIX}/`) && !isAdminLogin);

  async function getRole() {
    if (!user) return null;
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();
    return profile?.role ?? null;
  }

  if (isStudentDashboard) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("redirect", pathname);
      return NextResponse.redirect(url);
    }
    const role = await getRole();
    if (role !== "student") {
      await supabase.auth.signOut();
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("error", "access_denied");
      return NextResponse.redirect(url);
    }
  }

  if (isAdminPanel) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("redirect", pathname);
      return NextResponse.redirect(url);
    }
    const role = await getRole();
    if (role !== "admin") {
      await supabase.auth.signOut();
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("error", "access_denied");
      return NextResponse.redirect(url);
    }
  }

  if (isStudentAuth && user) {
    const role = await getRole();
    if (role === "student") {
      const url = request.nextUrl.clone();
      url.pathname = DASHBOARD_PREFIX;
      return NextResponse.redirect(url);
    }
  }

  if (isAdminLogin && user) {
    const role = await getRole();
    if (role === "admin") {
      const url = request.nextUrl.clone();
      url.pathname = ADMIN_PREFIX;
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register", "/admin/:path*"],
};
