import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { StudentForm } from "@/components/admin/forms/StudentForm";

export default function NewStudentPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Add student" />
      <StudentForm />
    </div>
  );
}
