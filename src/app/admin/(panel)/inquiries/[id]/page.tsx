import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { InquiryPanel } from "@/components/admin/InquiryPanel";
import { createClient } from "@/lib/supabase/server";
import type { Inquiry } from "@/types/admin";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function InquiryDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("inquiries").select("*").eq("id", id).single();
  if (!data) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <AdminPageHeader title="Inquiry details" />
      <InquiryPanel inquiry={data as Inquiry} />
    </div>
  );
}
