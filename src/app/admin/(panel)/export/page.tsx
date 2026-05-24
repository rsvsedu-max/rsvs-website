import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ExportPanel } from "@/components/admin/ExportPanel";

export default function AdminExportPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader
        title="Export data"
        description="Download Excel (.xlsx) reports for students, courses, payments, and more."
      />
      <ExportPanel />
    </div>
  );
}
