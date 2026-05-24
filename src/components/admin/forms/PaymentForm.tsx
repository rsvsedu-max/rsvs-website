"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import type { Payment } from "@/types/student";
import type { Profile } from "@/types/student";

const inputClass =
  "mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

interface PaymentFormProps {
  students: Pick<Profile, "id" | "full_name">[];
  payment?: Payment;
}

export function PaymentForm({ students, payment }: PaymentFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const payload = {
      student_id: fd.get("student_id") as string,
      title: fd.get("title") as string,
      amount: Number(fd.get("amount")),
      due_date: (fd.get("due_date") as string) || null,
      status: fd.get("status") as string,
      paid_at: fd.get("status") === "paid" ? new Date().toISOString() : null,
    };

    const supabase = createClient();
    const { error } = payment
      ? await supabase.from("payments").update(payload).eq("id", payment.id)
      : await supabase.from("payments").insert(payload);

    if (error) alert(error.message);
    else {
      router.push("/admin/fees");
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4 rounded-xl border border-border bg-surface p-6">
      <div>
        <label className="text-sm font-medium">Student *</label>
        <select name="student_id" required defaultValue={payment?.student_id} className={inputClass}>
          <option value="">Select</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>{s.full_name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm font-medium">Title *</label>
        <input name="title" required defaultValue={payment?.title} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Amount (₹) *</label>
        <input name="amount" type="number" step="0.01" required defaultValue={payment?.amount} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Due date</label>
        <input name="due_date" type="date" defaultValue={payment?.due_date ?? ""} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Status</label>
        <select name="status" defaultValue={payment?.status ?? "pending"} className={inputClass}>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>
      <Button type="submit" disabled={loading}>Save payment</Button>
    </form>
  );
}
