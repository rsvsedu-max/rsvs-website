import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { NoticeForm } from "@/components/admin/forms/NoticeForm";
import { createClient } from "@/lib/supabase/server";
import type { AdminNotice } from "@/types/admin";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditNoticePage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("notices").select("*").eq("id", id).single();
  if (!data) notFound();

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Edit notice" />
      <NoticeForm notice={data as AdminNotice} />
    </div>
  );
}
