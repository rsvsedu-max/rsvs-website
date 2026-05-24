import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getCourseBySlug } from "@/lib/data";
import { modeLabels } from "@/lib/utils";

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CourseDetailPageProps) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  return {
    title: course?.title ?? "Course",
    description: course?.short_description,
  };
}

const placeholders: Record<string, string> = {
  online: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80",
  offline: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80",
  career: "https://images.unsplash.com/photo-1521737711862-ece3cc7dbb7c?w=1200&q=80",
};

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) notFound();

  const image = course.image_url ?? placeholders[course.mode] ?? placeholders.offline;

  return (
    <>
      <div className="border-b border-border bg-surface-alt">
        <Container className="py-8">
          <Link href="/courses" className="text-sm font-medium text-primary hover:underline">
            ← Back to courses
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Badge variant="accent">{modeLabels[course.mode]}</Badge>
            {course.duration && (
              <span className="text-sm text-muted">{course.duration}</span>
            )}
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl">
            {course.title}
          </h1>
          <p className="mt-2 max-w-2xl text-muted">{course.short_description}</p>
        </Container>
      </div>

      <Container className="py-10">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="relative mb-8 aspect-video overflow-hidden rounded-xl">
              <Image src={image} alt={course.title} fill className="object-cover" priority />
            </div>
            <h2 className="font-display text-xl font-semibold">About this course</h2>
            <p className="mt-3 leading-relaxed text-muted">{course.description}</p>

            {course.syllabus.length > 0 && (
              <>
                <h2 className="mt-8 font-display text-xl font-semibold">Syllabus</h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {course.syllabus.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm"
                    >
                      <span className="text-accent">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside>
            <div className="sticky top-24 rounded-xl border border-border bg-surface p-6 shadow-sm">
              {course.fee && (
                <p className="text-sm text-muted">Course fee</p>
              )}
              {course.fee && (
                <p className="font-display text-2xl font-bold text-primary">{course.fee}</p>
              )}
              {course.duration && (
                <p className="mt-3 text-sm text-muted">
                  Duration: <span className="font-medium text-foreground">{course.duration}</span>
                </p>
              )}
              <Button href={`/admission?course=${course.slug}`} className="mt-6 w-full" size="lg">
                Apply for this course
              </Button>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
