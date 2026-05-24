import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import type { StudyMaterial } from "@/types/student";

interface MaterialsListProps {
  materials: StudyMaterial[];
}

export function MaterialsList({ materials }: MaterialsListProps) {
  if (materials.length === 0) {
    return (
      <EmptyState
        title="No study materials yet"
        description="Materials appear here once you are enrolled in a course."
      />
    );
  }

  const grouped = materials.reduce<Record<string, StudyMaterial[]>>((acc, m) => {
    const key = m.course?.title ?? "General";
    if (!acc[key]) acc[key] = [];
    acc[key].push(m);
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      {Object.entries(grouped).map(([courseTitle, items]) => (
        <div key={courseTitle}>
          <h2 className="mb-4 font-display text-lg font-semibold text-foreground">
            {courseTitle}
          </h2>
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.id}>
                <Card hover={false} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-medium text-foreground">{item.title}</h3>
                      <Badge>{item.file_type.toUpperCase()}</Badge>
                    </div>
                    {item.description && (
                      <p className="mt-1 text-sm text-muted">{item.description}</p>
                    )}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <a
                      href={item.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-primary px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/5"
                    >
                      View
                    </a>
                    <a
                      href={item.file_url}
                      download
                      className="rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-white hover:bg-primary-dark"
                    >
                      Download
                    </a>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
