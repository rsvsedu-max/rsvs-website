import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { createClient } from "@/lib/supabase/server";

export default async function AdminGalleryPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("gallery_albums").select("*").order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Gallery" actionHref="/admin/gallery/new" actionLabel="New album" />
      <DataTable
        data={(data ?? []) as Record<string, unknown>[]}
        columns={[
          { key: "title", header: "Album" },
          { key: "slug", header: "Slug" },
          {
            key: "actions",
            header: "Actions",
            render: (r) => (
              <Link href={`/admin/gallery/${r.id}`} className="text-primary hover:underline">
                Manage
              </Link>
            ),
          },
        ]}
      />
    </div>
  );
}
