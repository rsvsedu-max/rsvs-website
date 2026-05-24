"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import type { AdminNotice } from "@/types/admin";

const inputClass =
  "mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

interface NoticeFormProps {
  notice?: AdminNotice;
}

export function NoticeForm({ notice }: NoticeFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const payload = {
      title: fd.get("title") as string,
      content: fd.get("content") as string,
      audience: fd.get("audience") as string,
      is_important: fd.get("is_important") === "on",
      is_published: fd.get("is_published") === "on",
      attachment_url: (fd.get("attachment_url") as string) || null,
      published_at: fd.get("published_at") as string,
    };

    const supabase = createClient();
    const { error } = notice
      ? await supabase.from("notices").update(payload).eq("id", notice.id)
      : await supabase.from("notices").insert(payload);

    if (error) alert(error.message);
    else {
      router.push("/admin/notices");
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 rounded-xl border border-border bg-surface p-6">
      <div>
        <label className="text-sm font-medium">Title *</label>
        <input name="title" required defaultValue={notice?.title} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Content *</label>
        <textarea name="content" required rows={5} defaultValue={notice?.content} className={inputClass} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium">Audience</label>
          <select name="audience" defaultValue={notice?.audience ?? "public"} className={inputClass}>
            <option value="public">Public</option>
            <option value="students">Students only</option>
            <option value="all">All</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Publish date</label>
          <input
            name="published_at"
            type="datetime-local"
            defaultValue={
              notice?.published_at
                ? new Date(notice.published_at).toISOString().slice(0, 16)
                : new Date().toISOString().slice(0, 16)
            }
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium">Attachment URL</label>
        <input name="attachment_url" defaultValue={notice?.attachment_url ?? ""} className={inputClass} />
      </div>
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input name="is_important" type="checkbox" defaultChecked={notice?.is_important} />
          Important
        </label>
        <label className="flex items-center gap-2">
          <input name="is_published" type="checkbox" defaultChecked={notice?.is_published ?? true} />
          Published
        </label>
      </div>
      <Button type="submit" disabled={loading}>Save notice</Button>
    </form>
  );
}
