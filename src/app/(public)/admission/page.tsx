import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { RegistrationForm } from "@/components/registration/RegistrationForm";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { getCourses } from "@/lib/data";

export const metadata = {
  title: "Admission",
};

export default async function AdmissionPage() {
  const courses = await getCourses();

  return (
    <>
      <PageHeader
        title="Admission Application"
        description="Fill in the form below to apply for admission. Upload required documents in PDF or image format."
      />
      <Container className="py-10 sm:py-14">
        <Card className="mx-auto max-w-2xl p-6 sm:p-8">
          <Suspense fallback={<p className="text-muted">Loading form…</p>}>
            <RegistrationForm
              courses={courses.map((c) => ({ slug: c.slug, title: c.title }))}
            />
          </Suspense>
        </Card>
      </Container>
    </>
  );
}
