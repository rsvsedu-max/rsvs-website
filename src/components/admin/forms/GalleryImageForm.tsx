"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

const inputClass =
  "mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

export function GalleryImageForm({ albumId }: { albumId: string }) {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!url) return alert("Add image URL or upload");
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const supabase = createClient();
    const { error } = await supabase.from("gallery_images").insert({
      album_id: albumId,
      url,
      caption: (fd.get("caption") as string) || null,
      sort_order: Number(fd.get("sort_order") ?? 0),
    });
    if (error) alert(error.message);
    else router.refresh();
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-surface-alt p-4 space-y-3">
      <p className="text-sm font-medium">Add photo</p>
      <input
        type="file"
        accept="image/*"
        className="block w-full text-sm"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          const body = new FormData();
          body.append("file", f);
          body.append("bucket", "gallery");
          const res = await fetch("/api/admin/upload", { method: "POST", body });
          const data = await res.json();
          if (res.ok) setUrl(data.url);
        }}
      />
      <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Image URL" className={inputClass} required />
      <input name="caption" placeholder="Caption" className={inputClass} />
      <input name="sort_order" type="number" defaultValue={0} className={inputClass} />
      <Button type="submit" size="sm" disabled={loading}>Add photo</Button>
    </form>
  );
}
