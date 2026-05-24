import Link from "next/link";
import { KpiCard } from "@/components/admin/KpiCard";
import { getAdminKpis } from "@/lib/admin/stats";

export default async function AdminDashboardPage() {
  const kpis = await getAdminKpis();

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-2xl font-bold sm:text-3xl">Dashboard</h1>
      <p className="mt-2 text-muted">Overview of RSVS Educational Institute</p>

      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <KpiCard label="Total students" value={kpis.totalStudents} />
        <KpiCard label="Courses" value={kpis.totalCourses} />
        <KpiCard
          label="Revenue (paid)"
          value={`₹${kpis.revenue.toLocaleString("en-IN")}`}
        />
        <KpiCard
          label="Pending inquiries"
          value={kpis.pendingInquiries}
          hint={`${kpis.pendingApplications} pending applications`}
        />
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { href: "/admin/applications", label: "Review applications", count: kpis.pendingApplications },
          { href: "/admin/inquiries", label: "Answer inquiries", count: kpis.pendingInquiries },
          { href: "/admin/students", label: "Manage students", count: kpis.totalStudents },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl border border-border bg-surface p-4 transition-shadow hover:shadow-md"
          >
            <p className="font-medium text-foreground">{item.label}</p>
            <p className="mt-1 text-2xl font-bold text-primary">{item.count}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
