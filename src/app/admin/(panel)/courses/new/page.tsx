import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CourseForm } from "@/components/admin/forms/CourseForm";

export default function NewCoursePage() {
  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Add course" />
      <CourseForm />
    </div>
  );
}
