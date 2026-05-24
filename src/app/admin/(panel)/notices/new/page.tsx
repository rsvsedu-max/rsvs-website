import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { NoticeForm } from "@/components/admin/forms/NoticeForm";

export default function NewNoticePage() {
  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Create notice" />
      <NoticeForm />
    </div>
  );
}
