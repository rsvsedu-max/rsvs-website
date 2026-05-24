import { NoticeCard } from "@/components/notices/NoticeCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { getStudentNotices } from "@/lib/data/student";

export const metadata = { title: "Notices" };

export default async function StudentNoticesPage() {
  const notices = await getStudentNotices();

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-2xl font-bold sm:text-3xl">Notices</h1>
      <p className="mt-2 text-muted">Announcements for enrolled students.</p>

      <div className="mt-8 space-y-4">
        {notices.length === 0 ? (
          <EmptyState title="No notices" description="Check back later for updates." />
        ) : (
          notices.map((notice) => (
            <NoticeCard key={notice.id} notice={notice} />
          ))
        )}
      </div>
    </div>
  );
}
