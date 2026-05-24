import { ContactForm } from "@/components/contact/ContactForm";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { getInstituteInfo } from "@/lib/data";

export const metadata = {
  title: "Contact",
};

export default async function ContactPage() {
  const institute = await getInstituteInfo();

  return (
    <>
      <PageHeader
        title="Contact Us"
        description="Reach out for admissions, enquiries, or a campus visit."
      />
      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Card className="p-6">
              <h2 className="font-display text-lg font-semibold">Send a message</h2>
              <div className="mt-4">
                <ContactForm />
              </div>
            </Card>

            <div className="mt-8 space-y-4">
              <h2 className="font-display text-lg font-semibold">Contact details</h2>
              <ul className="space-y-3 text-sm text-muted">
                {institute?.address && (
                  <li>
                    <span className="font-medium text-foreground">Address: </span>
                    {institute.address}
                  </li>
                )}
                {institute?.phone && (
                  <li>
                    <span className="font-medium text-foreground">Phone: </span>
                    <a href={`tel:${institute.phone.replace(/\s/g, "")}`} className="text-primary hover:underline">
                      {institute.phone}
                    </a>
                  </li>
                )}
                {institute?.email && (
                  <li>
                    <span className="font-medium text-foreground">Email: </span>
                    <a href={`mailto:${institute.email}`} className="text-primary hover:underline">
                      {institute.email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="mb-4 font-display text-lg font-semibold">Location</h2>
            <MapEmbed />
          </div>
        </div>
      </Container>
    </>
  );
}
