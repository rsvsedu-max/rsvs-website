import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { StudentForm } from "@/components/admin/forms/StudentForm";
import { StudentDelete } from "@/components/admin/StudentDelete";
import { createClient } from "@/lib/supabase/server";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditStudentPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: student } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .eq("role", "student")
    .single();

  if (!student) notFound();

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Edit student" />
      <StudentForm student={student} />
      <div className="mt-8">
        <StudentDelete id={student.id} />
      </div>
    </div>
  );
}
