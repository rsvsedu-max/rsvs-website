import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { PaymentForm } from "@/components/admin/forms/PaymentForm";
import { createClient } from "@/lib/supabase/server";

export default async function NewPaymentPage() {
  const supabase = await createClient();
  const { data: students } = await supabase
    .from("profiles")
    .select("id, full_name")
    .eq("role", "student")
    .order("full_name");

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Add payment record" />
      <PaymentForm students={students ?? []} />
    </div>
  );
}
