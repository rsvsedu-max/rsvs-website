import { NextResponse } from "next/server";
import { assertAdminApi } from "@/lib/auth/admin";
import { jsonToExcelBuffer } from "@/lib/export/excel";
import { createClient } from "@/lib/supabase/server";
import type { ExportType } from "@/types/admin";

const exporters: Record<
  ExportType,
  { sheet: string; fetch: (supabase: Awaited<ReturnType<typeof createClient>>) => Promise<Record<string, unknown>[]> }
> = {
  students: {
    sheet: "Students",
    fetch: async (supabase) => {
      const { data } = await supabase
        .from("profiles")
        .select("id, full_name, email, phone, qualification, created_at")
        .eq("role", "student")
        .order("created_at", { ascending: false });
      return (data ?? []) as Record<string, unknown>[];
    },
  },
  courses: {
    sheet: "Courses",
    fetch: async (supabase) => {
      const { data } = await supabase.from("courses").select("*").order("title");
      return (data ?? []) as Record<string, unknown>[];
    },
  },
  payments: {
    sheet: "Payments",
    fetch: async (supabase) => {
      const { data } = await supabase.from("payments").select("*").order("created_at", { ascending: false });
      return (data ?? []) as Record<string, unknown>[];
    },
  },
  applications: {
    sheet: "Applications",
    fetch: async (supabase) => {
      const { data } = await supabase.from("registrations").select("*").order("created_at", { ascending: false });
      return (data ?? []) as Record<string, unknown>[];
    },
  },
  inquiries: {
    sheet: "Inquiries",
    fetch: async (supabase) => {
      const { data } = await supabase.from("inquiries").select("*").order("created_at", { ascending: false });
      return (data ?? []) as Record<string, unknown>[];
    },
  },
  registrations: {
    sheet: "Registrations",
    fetch: async (supabase) => {
      const { data } = await supabase.from("registrations").select("*").order("created_at", { ascending: false });
      return (data ?? []) as Record<string, unknown>[];
    },
  },
};

export async function GET(request: Request) {
  try {
    await assertAdminApi();
    const type = new URL(request.url).searchParams.get("type") as ExportType;
    const exporter = exporters[type];
    if (!exporter) {
      return NextResponse.json({ error: "Invalid export type" }, { status: 400 });
    }

    const supabase = await createClient();
    const rows = await exporter.fetch(supabase);
    const buffer = jsonToExcelBuffer(rows, exporter.sheet);

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="rsvs-${type}-${Date.now()}.xlsx"`,
      },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Export failed";
    const status = msg === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ error: msg }, { status });
  }
}
