import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { MaterialDelete } from "@/components/admin/MaterialDelete";
import { createClient } from "@/lib/supabase/server";

export default async function AdminMaterialsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("study_materials")
    .select("id, title, file_url, course:courses(title)")
    .order("sort_order");

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader
        title="Study materials"
        actionHref="/admin/materials/new"
        actionLabel="Upload material"
      />
      <DataTable
        data={(data ?? []) as Record<string, unknown>[]}
        columns={[
          { key: "title", header: "Title" },
          {
            key: "course",
            header: "Course",
            render: (r) => {
              const c = r.course as { title?: string } | { title?: string }[] | null;
              if (Array.isArray(c)) return c[0]?.title ?? "—";
              return c?.title ?? "—";
            },
          },
          {
            key: "file_url",
            header: "File",
            render: (r) => (
              <a href={String(r.file_url)} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                View
              </a>
            ),
          },
          {
            key: "actions",
            header: "Actions",
            render: (r) => (
              <span className="flex gap-3">
                <Link href={`/admin/materials/${r.id}`} className="text-primary hover:underline">
                  Edit
                </Link>
                <MaterialDelete id={String(r.id)} />
              </span>
            ),
          },
        ]}
      />
    </div>
  );
}
