import { ShortcutTile } from "@/components/portal/ShortcutTile";
import { StatCard } from "@/components/portal/StatCard";
import { getDashboardStats } from "@/lib/data/student";
import { requireStudent } from "@/lib/auth";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const profile = await requireStudent();
  const stats = await getDashboardStats(profile.id);

  const firstName = profile.full_name.split(" ")[0];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="rounded-2xl bg-gradient-to-br from-primary to-primary-dark p-6 text-white sm:p-8">
        <p className="text-sm font-medium text-white/80">Welcome back</p>
        <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
          Hello, {firstName}!
        </h1>
        <p className="mt-2 max-w-lg text-sm text-white/85">
          Track your courses, download study materials, and manage fees from your dashboard.
        </p>
        <p className="mt-4 text-xs text-white/60">
          Member since {formatDate(profile.created_at)}
        </p>
      </section>

      <section>
        <h2 className="mb-4 font-display text-lg font-semibold">Quick stats</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <StatCard label="Active courses" value={stats.enrolledCourses} />
          <StatCard label="Study materials" value={stats.materialsCount} />
          <StatCard
            label="Pending fees"
            value={stats.pendingFees > 0 ? `₹${stats.pendingFees.toLocaleString("en-IN")}` : "₹0"}
            accent={stats.pendingFees > 0}
          />
          <StatCard label="Important notices" value={stats.unreadNotices} />
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-display text-lg font-semibold">Shortcuts</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <ShortcutTile
            href="/dashboard/courses"
            icon="📚"
            title="My Courses"
            description="View enrolled programmes and progress"
          />
          <ShortcutTile
            href="/dashboard/materials"
            icon="📄"
            title="Study Materials"
            description="PDF notes and resources"
          />
          <ShortcutTile
            href="/dashboard/notices"
            icon="📢"
            title="Notices"
            description="Institute announcements"
          />
          <ShortcutTile
            href="/dashboard/fees"
            icon="💳"
            title="Fees & Payments"
            description="View dues and payment status"
          />
          <ShortcutTile
            href="/dashboard/profile"
            icon="👤"
            title="Profile"
            description="Update your personal details"
          />
          <ShortcutTile
            href="/admission"
            icon="📝"
            title="New admission"
            description="Apply for another course"
          />
        </div>
      </section>
    </div>
  );
}
