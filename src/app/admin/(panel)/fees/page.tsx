import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DataTable } from "@/components/admin/DataTable";
import { PaymentDelete } from "@/components/admin/PaymentDelete";
import { createClient } from "@/lib/supabase/server";

export default async function AdminFeesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("payments")
    .select("id, title, amount, status, due_date, student:profiles(full_name)")
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Fees & payments" actionHref="/admin/fees/new" actionLabel="Add payment" />
      <DataTable
        data={(data ?? []) as Record<string, unknown>[]}
        columns={[
          { key: "title", header: "Title" },
          {
            key: "student",
            header: "Student",
            render: (r) => {
              const s = r.student as { full_name?: string } | { full_name?: string }[] | null;
              if (Array.isArray(s)) return s[0]?.full_name ?? "—";
              return s?.full_name ?? "—";
            },
          },
          {
            key: "amount",
            header: "Amount",
            render: (r) => `₹${Number(r.amount).toLocaleString("en-IN")}`,
          },
          { key: "status", header: "Status" },
          {
            key: "actions",
            header: "Actions",
            render: (r) => (
              <span className="flex gap-3">
                <Link href={`/admin/fees/${r.id}`} className="text-primary hover:underline">
                  Edit
                </Link>
                <PaymentDelete id={String(r.id)} />
              </span>
            ),
          },
        ]}
      />
    </div>
  );
}
