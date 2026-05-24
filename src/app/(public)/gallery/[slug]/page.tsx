import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { getAlbumBySlug, getAlbumImages } from "@/lib/data";

interface AlbumPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: AlbumPageProps) {
  const { slug } = await params;
  const album = await getAlbumBySlug(slug);
  return { title: album?.title ?? "Album" };
}

export default async function AlbumPage({ params }: AlbumPageProps) {
  const { slug } = await params;
  const album = await getAlbumBySlug(slug);

  if (!album) notFound();

  const images = await getAlbumImages(album.id);
  const cover = album.cover_image;

  return (
    <>
      <div className="border-b border-border bg-surface-alt">
        <Container className="py-8">
          <Link href="/gallery" className="text-sm font-medium text-primary hover:underline">
            ← Back to gallery
          </Link>
          <h1 className="mt-4 font-display text-3xl font-bold">{album.title}</h1>
          {album.description && (
            <p className="mt-2 max-w-2xl text-muted">{album.description}</p>
          )}
        </Container>
      </div>

      <Container className="py-10">
        {images.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((img) => (
              <figure
                key={img.id}
                className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={img.url}
                    alt={img.caption ?? album.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                {img.caption && (
                  <figcaption className="px-4 py-2 text-sm text-muted">{img.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>
        ) : cover ? (
          <div className="relative mx-auto max-w-3xl aspect-video overflow-hidden rounded-xl">
            <Image src={cover} alt={album.title} fill className="object-cover" />
          </div>
        ) : (
          <EmptyState
            title="No photos in this album"
            description="Add images to gallery_images in Supabase."
          />
        )}
      </Container>
    </>
  );
}
