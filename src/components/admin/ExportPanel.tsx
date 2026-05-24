"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { ExportType } from "@/types/admin";

const types: { id: ExportType; label: string }[] = [
  { id: "students", label: "Students" },
  { id: "courses", label: "Courses" },
  { id: "payments", label: "Payments" },
  { id: "applications", label: "Applications" },
  { id: "inquiries", label: "Inquiries" },
];

export function ExportPanel() {
  const [loading, setLoading] = useState<string | null>(null);

  async function download(type: ExportType) {
    setLoading(type);
    try {
      const res = await fetch(`/api/admin/export?type=${type}`);
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Export failed");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `rsvs-${type}.xlsx`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      alert(e instanceof Error ? e.message : "Export failed");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {types.map((t) => (
        <div key={t.id} className="rounded-xl border border-border bg-surface p-4">
          <p className="font-medium">{t.label}</p>
          <Button
            className="mt-3"
            size="sm"
            variant="outline"
            disabled={loading === t.id}
            onClick={() => download(t.id)}
          >
            {loading === t.id ? "Exporting…" : "Download Excel"}
          </Button>
        </div>
      ))}
    </div>
  );
}
