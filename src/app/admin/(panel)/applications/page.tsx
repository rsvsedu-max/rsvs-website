import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";

export default async function AdminApplicationsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("registrations")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Applications" description="Admission form submissions" />
      <DataTable
        data={(data ?? []) as Record<string, unknown>[]}
        columns={[
          { key: "full_name", header: "Applicant" },
          { key: "email", header: "Email" },
          { key: "course_slug", header: "Course" },
          { key: "status", header: "Status" },
          {
            key: "created_at",
            header: "Applied",
            render: (r) => formatDate(String(r.created_at)),
          },
          {
            key: "actions",
            header: "Actions",
            render: (r) => (
              <Link href={`/admin/applications/${r.id}`} className="text-primary hover:underline">
                Review
              </Link>
            ),
          },
        ]}
      />
    </div>
  );
}
