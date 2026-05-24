"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types/student";

const inputClass =
  "mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

interface StudentFormProps {
  student?: Profile & { email?: string | null };
}

export function StudentForm({ student }: StudentFormProps) {
  const router = useRouter();
  const isEdit = !!student;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);

    try {
      if (!isEdit) {
        const res = await fetch("/api/admin/students", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: fd.get("email"),
            password: fd.get("password"),
            full_name: fd.get("full_name"),
            phone: fd.get("phone"),
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
      } else {
        const supabase = createClient();
        const { error: err } = await supabase
          .from("profiles")
          .update({
            full_name: fd.get("full_name") as string,
            phone: (fd.get("phone") as string) || null,
            address: (fd.get("address") as string) || null,
            qualification: (fd.get("qualification") as string) || null,
            updated_at: new Date().toISOString(),
          })
          .eq("id", student.id);
        if (err) throw err;
      }
      router.push("/admin/students");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4 rounded-xl border border-border bg-surface p-6">
      {!isEdit && (
        <>
          <div>
            <label className="text-sm font-medium">Email *</label>
            <input name="email" type="email" required className={inputClass} />
          </div>
          <div>
            <label className="text-sm font-medium">Password *</label>
            <input name="password" type="password" required minLength={6} className={inputClass} />
          </div>
        </>
      )}
      {isEdit && student.email && (
        <p className="text-sm text-muted">Email: {student.email}</p>
      )}
      <div>
        <label className="text-sm font-medium">Full name *</label>
        <input name="full_name" required defaultValue={student?.full_name} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Phone</label>
        <input name="phone" defaultValue={student?.phone ?? ""} className={inputClass} />
      </div>
      {isEdit && (
        <>
          <div>
            <label className="text-sm font-medium">Address</label>
            <textarea name="address" rows={2} defaultValue={student?.address ?? ""} className={inputClass} />
          </div>
          <div>
            <label className="text-sm font-medium">Qualification</label>
            <input name="qualification" defaultValue={student?.qualification ?? ""} className={inputClass} />
          </div>
        </>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : isEdit ? "Update student" : "Create student"}
      </Button>
    </form>
  );
}
