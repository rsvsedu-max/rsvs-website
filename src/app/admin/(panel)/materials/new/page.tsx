import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { MaterialForm } from "@/components/admin/forms/MaterialForm";
import { createClient } from "@/lib/supabase/server";

export default async function NewMaterialPage() {
  const supabase = await createClient();
  const { data: courses } = await supabase.from("courses").select("id, title").order("title");

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Upload study material" />
      <MaterialForm courses={courses ?? []} />
    </div>
  );
}
