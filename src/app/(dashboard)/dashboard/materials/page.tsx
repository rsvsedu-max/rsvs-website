import { MaterialsList } from "@/components/portal/MaterialsList";
import { getStudentMaterials } from "@/lib/data/student";
import { requireStudent } from "@/lib/auth";

export const metadata = { title: "Study Materials" };

export default async function MaterialsPage() {
  const profile = await requireStudent();
  const materials = await getStudentMaterials(profile.id);

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="font-display text-2xl font-bold sm:text-3xl">Study Materials</h1>
      <p className="mt-2 text-muted">View and download PDFs for your enrolled courses.</p>
      <div className="mt-8">
        <MaterialsList materials={materials} />
      </div>
    </div>
  );
}
