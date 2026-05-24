import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ApplicationActions } from "@/components/admin/ApplicationActions";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import type { Application } from "@/types/admin";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ApplicationDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("registrations").select("*").eq("id", id).single();
  if (!data) notFound();

  const app = data as Application;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <AdminPageHeader title={app.full_name} description={`Applied ${formatDate(app.created_at)}`} />
      <div className="rounded-xl border border-border bg-surface p-6 space-y-3 text-sm">
        <p><span className="text-muted">Email:</span> {app.email}</p>
        <p><span className="text-muted">Phone:</span> {app.phone}</p>
        {app.course_slug && <p><span className="text-muted">Course:</span> {app.course_slug}</p>}
        {app.qualification && <p><span className="text-muted">Qualification:</span> {app.qualification}</p>}
        {app.address && <p><span className="text-muted">Address:</span> {app.address}</p>}
        {app.message && <p><span className="text-muted">Message:</span> {app.message}</p>}
        {app.document_urls?.length > 0 && (
          <div>
            <p className="text-muted">Documents:</p>
            <ul className="mt-1 list-inside list-disc">
              {app.document_urls.map((url) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Download
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <ApplicationActions application={app} />
    </div>
  );
}
