"use client";

import { useRouter } from "next/navigation";
import { DeleteButton } from "@/components/admin/DeleteButton";

export function StudentDelete({ id }: { id: string }) {
  const router = useRouter();

  return (
    <DeleteButton
      label="Delete student"
      onDelete={async () => {
        const res = await fetch(`/api/admin/students?id=${id}`, { method: "DELETE" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        router.push("/admin/students");
        router.refresh();
      }}
    />
  );
}
