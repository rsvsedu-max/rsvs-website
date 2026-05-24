import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";

export default async function AdminStudentsPage() {
  const supabase = await createClient();
  const { data: students } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", "student")
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader
        title="Students"
        description="Manage student accounts and profiles"
        actionHref="/admin/students/new"
        actionLabel="Add student"
      />
      <DataTable
        data={(students ?? []) as Record<string, unknown>[]}
        columns={[
          { key: "full_name", header: "Name" },
          { key: "email", header: "Email" },
          { key: "phone", header: "Phone" },
          {
            key: "created_at",
            header: "Joined",
            render: (r) => formatDate(String(r.created_at)),
          },
          {
            key: "actions",
            header: "Actions",
            render: (r) => (
              <Link href={`/admin/students/${r.id}`} className="text-primary hover:underline">
                Edit
              </Link>
            ),
          },
        ]}
      />
    </div>
  );
}
