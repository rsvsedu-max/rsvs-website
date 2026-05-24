import { PageHeader } from "@/components/layout/PageHeader";
import { NoticeCard } from "@/components/notices/NoticeCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section } from "@/components/ui/Section";
import { getAllNotices } from "@/lib/data";

export const metadata = {
  title: "Notices",
};

export default async function NoticesPage() {
  const notices = await getAllNotices();

  return (
    <>
      <PageHeader
        title="Notices & Announcements"
        description="Official updates from RSVS Educational Institute."
      />
      <Section>
        {notices.length > 0 ? (
          <div className="mx-auto max-w-3xl space-y-4">
            {notices.map((notice) => (
              <NoticeCard key={notice.id} notice={notice} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No notices published"
            description="Add notices in Supabase to display them here."
          />
        )}
      </Section>
    </>
  );
}
