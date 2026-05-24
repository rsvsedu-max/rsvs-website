"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import type { Course } from "@/types/database";
import type { StudyMaterial } from "@/types/student";

const inputClass =
  "mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

interface MaterialFormProps {
  courses: Pick<Course, "id" | "title">[];
  material?: StudyMaterial;
}

export function MaterialForm({ courses, material }: MaterialFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fileUrl, setFileUrl] = useState(material?.file_url ?? "");

  async function uploadFile(file: File) {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("bucket", "study-materials");
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    setFileUrl(data.url);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!fileUrl) {
      alert("Upload a PDF or enter a file URL");
      return;
    }
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const payload = {
      course_id: fd.get("course_id") as string,
      title: fd.get("title") as string,
      description: (fd.get("description") as string) || null,
      file_url: fileUrl,
      file_type: "pdf",
      sort_order: Number(fd.get("sort_order") ?? 0),
    };

    const supabase = createClient();
    const { error } = material
      ? await supabase.from("study_materials").update(payload).eq("id", material.id)
      : await supabase.from("study_materials").insert(payload);

    if (error) alert(error.message);
    else {
      router.push("/admin/materials");
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4 rounded-xl border border-border bg-surface p-6">
      <div>
        <label className="text-sm font-medium">Course *</label>
        <select name="course_id" required defaultValue={material?.course_id} className={inputClass}>
          <option value="">Select course</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm font-medium">Title *</label>
        <input name="title" required defaultValue={material?.title} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Description</label>
        <textarea name="description" rows={2} defaultValue={material?.description ?? ""} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Upload PDF</label>
        <input
          type="file"
          accept=".pdf"
          className="mt-1 block w-full text-sm"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) uploadFile(f).catch((err) => alert(err.message));
          }}
        />
      </div>
      <div>
        <label className="text-sm font-medium">File URL *</label>
        <input
          value={fileUrl}
          onChange={(e) => setFileUrl(e.target.value)}
          required
          className={inputClass}
        />
      </div>
      <div>
        <label className="text-sm font-medium">Sort order</label>
        <input name="sort_order" type="number" defaultValue={material?.sort_order ?? 0} className={inputClass} />
      </div>
      <Button type="submit" disabled={loading}>Save material</Button>
    </form>
  );
}
