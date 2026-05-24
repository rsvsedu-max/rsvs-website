import { FacultyCard } from "@/components/about/FacultyCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section } from "@/components/ui/Section";
import { getAchievements, getFaculty, getInstituteInfo } from "@/lib/data";

export const metadata = {
  title: "About Us",
};

export default async function AboutPage() {
  const [institute, faculty, achievements] = await Promise.all([
    getInstituteInfo(),
    getFaculty(),
    getAchievements(),
  ]);

  return (
    <>
      <PageHeader
        title="About Us"
        description={institute?.tagline ?? "Learn more about our institute, faculty, and achievements."}
      />

      <Section title="Our Institute">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="prose prose-slate max-w-none">
            <p className="text-muted leading-relaxed">
              {institute?.about ??
                "RSVS Educational Institute is committed to delivering quality education with a focus on student success and holistic development."}
            </p>
            {institute?.established_year && (
              <p className="mt-4 text-sm font-medium text-primary">
                Established in {institute.established_year}
              </p>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {institute?.vision && (
              <Card className="p-5">
                <h3 className="font-display font-semibold text-primary">Vision</h3>
                <p className="mt-2 text-sm text-muted">{institute.vision}</p>
              </Card>
            )}
            {institute?.mission && (
              <Card className="p-5">
                <h3 className="font-display font-semibold text-primary">Mission</h3>
                <p className="mt-2 text-sm text-muted">{institute.mission}</p>
              </Card>
            )}
          </div>
        </div>
      </Section>

      <Section title="Our Faculty" subtitle="Experienced educators dedicated to your success." alt>
        {faculty.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {faculty.map((member) => (
              <FacultyCard key={member.id} member={member} />
            ))}
          </div>
        ) : (
          <EmptyState title="Faculty profiles coming soon" />
        )}
      </Section>

      <Section title="Achievements" subtitle="Milestones we are proud of.">
        {achievements.length > 0 ? (
          <ul className="space-y-4">
            {achievements.map((item) => (
              <li key={item.id}>
                <Card className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display font-semibold text-foreground">{item.title}</h3>
                    {item.description && (
                      <p className="mt-1 text-sm text-muted">{item.description}</p>
                    )}
                  </div>
                  {item.year && (
                    <span className="shrink-0 rounded-full bg-accent/15 px-3 py-1 text-sm font-semibold text-accent-dark">
                      {item.year}
                    </span>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No achievements listed yet" />
        )}
      </Section>

      <Container className="pb-12">
        <Card className="bg-primary/5 p-6 text-center sm:p-8">
          <p className="font-display text-lg font-semibold text-foreground">
            Visit our campus or get in touch
          </p>
          <p className="mt-2 text-sm text-muted">
            {institute?.address ?? "Contact us for directions and office hours."}
          </p>
        </Card>
      </Container>
    </>
  );
}
