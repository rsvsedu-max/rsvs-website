import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { NoticeDelete } from "@/components/admin/NoticeDelete";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";

export default async function AdminNoticesPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("notices").select("*").order("published_at", { ascending: false });

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Notices" actionHref="/admin/notices/new" actionLabel="Create notice" />
      <DataTable
        data={(data ?? []) as Record<string, unknown>[]}
        columns={[
          { key: "title", header: "Title" },
          { key: "audience", header: "Audience" },
          {
            key: "is_published",
            header: "Status",
            render: (r) => (r.is_published ? "Published" : "Draft"),
          },
          {
            key: "published_at",
            header: "Date",
            render: (r) => formatDate(String(r.published_at)),
          },
          {
            key: "actions",
            header: "Actions",
            render: (r) => (
              <span className="flex gap-3">
                <Link href={`/admin/notices/${r.id}`} className="text-primary hover:underline">
                  Edit
                </Link>
                <NoticeDelete id={String(r.id)} />
              </span>
            ),
          },
        ]}
      />
    </div>
  );
}
