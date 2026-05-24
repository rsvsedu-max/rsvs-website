import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";

export default async function AdminInquiriesPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("inquiries").select("*").order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Inquiries" description="Contact form submissions" />
      <DataTable
        data={(data ?? []) as Record<string, unknown>[]}
        columns={[
          { key: "name", header: "Name" },
          { key: "subject", header: "Subject" },
          { key: "status", header: "Status" },
          {
            key: "created_at",
            header: "Date",
            render: (r) => formatDate(String(r.created_at)),
          },
          {
            key: "actions",
            header: "Actions",
            render: (r) => (
              <Link href={`/admin/inquiries/${r.id}`} className="text-primary hover:underline">
                View / Reply
              </Link>
            ),
          },
        ]}
      />
    </div>
  );
}
