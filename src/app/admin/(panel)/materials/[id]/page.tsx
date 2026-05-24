import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { MaterialForm } from "@/components/admin/forms/MaterialForm";
import { createClient } from "@/lib/supabase/server";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditMaterialPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const [{ data: material }, { data: courses }] = await Promise.all([
    supabase.from("study_materials").select("*").eq("id", id).single(),
    supabase.from("courses").select("id, title").order("title"),
  ]);

  if (!material) notFound();

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Edit material" />
      <MaterialForm courses={courses ?? []} material={material} />
    </div>
  );
}
