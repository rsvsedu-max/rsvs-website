import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { modeLabels } from "@/lib/utils";
import type { Course } from "@/types/database";

const placeholders: Record<string, string> = {
  online: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80",
  offline: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
  career: "https://images.unsplash.com/photo-1521737711862-ece3cc7dbb7c?w=600&q=80",
};

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const image = course.image_url ?? placeholders[course.mode] ?? placeholders.offline;

  return (
    <Card className="flex h-full flex-col">
      <Link href={`/courses/${course.slug}`} className="group block">
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-alt">
          <Image
            src={image}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute left-3 top-3">
            <Badge variant="accent">{modeLabels[course.mode]}</Badge>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary">
            {course.title}
          </h3>
          <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">
            {course.short_description}
          </p>
          <div className="mt-4 flex items-center justify-between text-sm">
            {course.duration && (
              <span className="text-muted">{course.duration}</span>
            )}
            {course.fee && (
              <span className="font-semibold text-primary">{course.fee}</span>
            )}
          </div>
        </div>
      </Link>
    </Card>
  );
}
