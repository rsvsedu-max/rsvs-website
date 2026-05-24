"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import type { GalleryAlbum } from "@/types/database";

const inputClass =
  "mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

interface GalleryAlbumFormProps {
  album?: GalleryAlbum;
}

export function GalleryAlbumForm({ album }: GalleryAlbumFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [coverUrl, setCoverUrl] = useState(album?.cover_image ?? "");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const slug = (fd.get("slug") as string).trim().toLowerCase().replace(/\s+/g, "-");
    const payload = {
      slug,
      title: fd.get("title") as string,
      description: (fd.get("description") as string) || null,
      cover_image: coverUrl || null,
    };

    const supabase = createClient();
    const { error } = album
      ? await supabase.from("gallery_albums").update(payload).eq("id", album.id)
      : await supabase.from("gallery_albums").insert(payload);

    if (error) alert(error.message);
    else {
      router.push(album ? `/admin/gallery/${album.id}` : "/admin/gallery");
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4 rounded-xl border border-border bg-surface p-6">
      <div>
        <label className="text-sm font-medium">Slug *</label>
        <input name="slug" required defaultValue={album?.slug} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Title *</label>
        <input name="title" required defaultValue={album?.title} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Description</label>
        <textarea name="description" rows={2} defaultValue={album?.description ?? ""} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Cover image</label>
        <input
          type="file"
          accept="image/*"
          className="mt-1 block w-full text-sm"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            const body = new FormData();
            body.append("file", f);
            body.append("bucket", "gallery");
            const res = await fetch("/api/admin/upload", { method: "POST", body });
            const data = await res.json();
            if (res.ok) setCoverUrl(data.url);
            else alert(data.error);
          }}
        />
        <input value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} className={`${inputClass} mt-2`} placeholder="Image URL" />
      </div>
      <Button type="submit" disabled={loading}>Save album</Button>
    </form>
  );
}
