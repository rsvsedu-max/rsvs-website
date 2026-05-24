import { DashboardShell } from "@/components/portal/DashboardShell";
import { requireStudent } from "@/lib/auth";

export const metadata = {
  title: "Student Portal",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await requireStudent();

  return <DashboardShell profile={profile}>{children}</DashboardShell>;
}
