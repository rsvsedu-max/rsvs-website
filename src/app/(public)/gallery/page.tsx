import { AlbumCard } from "@/components/gallery/AlbumCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section } from "@/components/ui/Section";
import { getGalleryAlbums } from "@/lib/data";

export const metadata = {
  title: "Gallery",
};

export default async function GalleryPage() {
  const albums = await getGalleryAlbums();

  return (
    <>
      <PageHeader
        title="Photo Gallery"
        description="Browse albums from events, campus life, and activities."
      />
      <Section>
        {albums.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((album) => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No albums yet"
            description="Create gallery albums in Supabase to display photos here."
          />
        )}
      </Section>
    </>
  );
}
