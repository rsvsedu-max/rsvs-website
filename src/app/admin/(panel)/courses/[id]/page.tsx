import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CourseForm } from "@/components/admin/forms/CourseForm";
import { createClient } from "@/lib/supabase/server";
import { normalizeCourse } from "@/lib/utils";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditCoursePage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("courses").select("*").eq("id", id).single();
  if (!data) notFound();

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Edit course" />
      <CourseForm course={normalizeCourse(data as Record<string, unknown>)} />
    </div>
  );
}
