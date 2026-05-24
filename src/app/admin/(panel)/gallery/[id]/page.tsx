import Image from "next/image";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { GalleryAlbumForm } from "@/components/admin/forms/GalleryAlbumForm";
import { GalleryImageForm } from "@/components/admin/forms/GalleryImageForm";
import { ImageDelete } from "@/components/admin/ImageDelete";
import { createClient } from "@/lib/supabase/server";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function AdminAlbumPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: album } = await supabase.from("gallery_albums").select("*").eq("id", id).single();
  if (!album) notFound();

  const { data: images } = await supabase
    .from("gallery_images")
    .select("*")
    .eq("album_id", id)
    .order("sort_order");

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <AdminPageHeader title={album.title} description="Edit album and manage photos" />
      <GalleryAlbumForm album={album} />
      <section>
        <h2 className="mb-4 font-display text-lg font-semibold">Photos</h2>
        <GalleryImageForm albumId={id} />
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(images ?? []).map((img) => (
            <li key={img.id} className="overflow-hidden rounded-xl border border-border">
              <div className="relative aspect-video">
                <Image src={img.url} alt={img.caption ?? ""} fill className="object-cover" sizes="300px" />
              </div>
              <div className="flex items-center justify-between p-2 text-sm">
                <span className="text-muted">{img.caption ?? "—"}</span>
                <ImageDelete id={img.id} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
