import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { GalleryAlbumForm } from "@/components/admin/forms/GalleryAlbumForm";

export default function NewAlbumPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="New album" />
      <GalleryAlbumForm />
    </div>
  );
}
