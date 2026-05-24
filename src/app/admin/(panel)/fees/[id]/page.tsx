import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { PaymentForm } from "@/components/admin/forms/PaymentForm";
import { createClient } from "@/lib/supabase/server";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditPaymentPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const [{ data: payment }, { data: students }] = await Promise.all([
    supabase.from("payments").select("*").eq("id", id).single(),
    supabase.from("profiles").select("id, full_name").eq("role", "student"),
  ]);
  if (!payment) notFound();

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Edit payment" />
      <PaymentForm students={students ?? []} payment={payment} />
    </div>
  );
}
