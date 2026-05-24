import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import type { GalleryAlbum } from "@/types/database";

const fallback =
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80";

interface AlbumCardProps {
  album: GalleryAlbum;
}

export function AlbumCard({ album }: AlbumCardProps) {
  const cover = album.cover_image ?? fallback;

  return (
    <Card>
      <Link href={`/gallery/${album.slug}`} className="group block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={cover}
            alt={album.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <h3 className="font-display text-lg font-semibold">{album.title}</h3>
            {album.description && (
              <p className="mt-1 line-clamp-2 text-sm text-white/85">{album.description}</p>
            )}
          </div>
        </div>
      </Link>
    </Card>
  );
}
