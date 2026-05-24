import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { getStudentEnrollments } from "@/lib/data/student";
import { requireStudent } from "@/lib/auth";
import { modeLabels } from "@/lib/utils";

const fallback = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80";

export const metadata = { title: "My Courses" };

export default async function MyCoursesPage() {
  const profile = await requireStudent();
  const enrollments = await getStudentEnrollments(profile.id);

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">My Courses</h1>
      <p className="mt-2 text-muted">Courses you are currently enrolled in.</p>

      <div className="mt-8">
        {enrollments.length === 0 ? (
          <EmptyState
            title="No enrolled courses"
            description="Contact the institute after admission to activate your enrollments."
          />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {enrollments.map((enrollment) => {
              const course = enrollment.course;
              if (!course) return null;
              const image = course.image_url ?? fallback;

              return (
                <li key={enrollment.id}>
                  <Card hover={false} className="overflow-hidden">
                    <div className="relative aspect-[16/9] bg-surface-alt">
                      <Image src={image} alt={course.title} fill className="object-cover" sizes="400px" />
                    </div>
                    <div className="p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="accent">{modeLabels[course.mode] ?? course.mode}</Badge>
                        <Badge>{enrollment.status}</Badge>
                      </div>
                      <h2 className="mt-2 font-display text-lg font-semibold">{course.title}</h2>
                      {course.duration && (
                        <p className="mt-1 text-sm text-muted">Duration: {course.duration}</p>
                      )}
                      <div className="mt-4">
                        <div className="flex justify-between text-xs text-muted">
                          <span>Progress</span>
                          <span>{enrollment.progress}%</span>
                        </div>
                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-alt">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${enrollment.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
