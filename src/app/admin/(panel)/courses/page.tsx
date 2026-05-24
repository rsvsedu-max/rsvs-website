import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CourseDelete } from "@/components/admin/CourseDelete";
import { DataTable } from "@/components/admin/DataTable";
import { createClient } from "@/lib/supabase/server";

export default async function AdminCoursesPage() {
  const supabase = await createClient();
  const { data: courses } = await supabase.from("courses").select("*").order("title");

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader
        title="Courses"
        actionHref="/admin/courses/new"
        actionLabel="Add course"
      />
      <DataTable
        data={(courses ?? []) as Record<string, unknown>[]}
        columns={[
          { key: "title", header: "Title" },
          { key: "mode", header: "Mode" },
          { key: "fee", header: "Fee" },
          {
            key: "actions",
            header: "Actions",
            render: (r) => (
              <span className="flex gap-3">
                <Link href={`/admin/courses/${r.id}`} className="text-primary hover:underline">
                  Edit
                </Link>
                <CourseDelete id={String(r.id)} />
              </span>
            ),
          },
        ]}
      />
    </div>
  );
}
