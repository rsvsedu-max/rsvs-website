import { Suspense } from "react";
import { CourseCard } from "@/components/courses/CourseCard";
import { CourseTabs } from "@/components/courses/CourseTabs";
import { PageHeader } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section } from "@/components/ui/Section";
import { getCourses } from "@/lib/data";
import type { CourseMode } from "@/types/database";

export const metadata = {
  title: "Courses",
};

interface CoursesPageProps {
  searchParams: Promise<{ mode?: string }>;
}

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  const { mode } = await searchParams;
  const validModes: CourseMode[] = ["online", "offline", "career"];
  const filter = validModes.includes(mode as CourseMode) ? (mode as CourseMode) : undefined;
  const courses = await getCourses(filter);

  return (
    <>
      <PageHeader
        title="Our Courses"
        description="Choose from online, offline, and career development programmes."
      />
      <Section>
        <Suspense fallback={<div className="h-10 animate-pulse rounded-full bg-surface-alt" />}>
          <CourseTabs />
        </Suspense>
        <div className="mt-8">
          {courses.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No courses in this category"
              description="Try another tab or add courses in Supabase."
            />
          )}
        </div>
      </Section>
    </>
  );
}
