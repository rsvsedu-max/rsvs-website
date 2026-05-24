import { Hero } from "@/components/home/Hero";
import { AlbumCard } from "@/components/gallery/AlbumCard";
import { CourseCard } from "@/components/courses/CourseCard";
import { NoticeCard } from "@/components/notices/NoticeCard";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import {
  getFeaturedCourses,
  getGalleryAlbums,
  getInstituteInfo,
  getLatestNotices,
} from "@/lib/data";

export default async function HomePage() {
  const [institute, courses, albums, notices] = await Promise.all([
    getInstituteInfo(),
    getFeaturedCourses(4),
    getGalleryAlbums(),
    getLatestNotices(3),
  ]);

  const title = institute?.name ?? siteConfig.name;
  const tagline = institute?.tagline;

  return (
    <>
      <Hero title={title} tagline={tagline} />

      <Section
        title="Popular Courses"
        subtitle="Explore our featured programmes — online, offline, and career-focused."
        action={<Button href="/courses" variant="outline" size="sm">View all</Button>}
      >
        {courses.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No courses yet"
            description="Run supabase/schema.sql in your Supabase project to load sample courses."
          />
        )}
      </Section>

      <Section
        title="Gallery"
        subtitle="Moments from campus life, events, and activities."
        alt
        action={<Button href="/gallery" variant="outline" size="sm">Full gallery</Button>}
      >
        {albums.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {albums.slice(0, 3).map((album) => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        ) : (
          <EmptyState title="No albums yet" description="Add gallery albums in Supabase." />
        )}
      </Section>

      <Section
        title="Latest Notices"
        subtitle="Stay updated with admissions, holidays, and announcements."
        action={<Button href="/notices" variant="outline" size="sm">All notices</Button>}
      >
        {notices.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-3">
            {notices.map((notice) => (
              <NoticeCard key={notice.id} notice={notice} compact />
            ))}
          </div>
        ) : (
          <EmptyState title="No notices yet" description="Publish notices from Supabase dashboard." />
        )}
      </Section>

      <section className="bg-primary py-12 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Ready to start your learning journey?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            Join RSVS Educational Institute and take the next step toward your goals.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/admission" variant="secondary" size="lg">
              Apply for Admission
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
