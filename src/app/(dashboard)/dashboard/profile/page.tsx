import { ProfileForm } from "@/components/portal/ProfileForm";
import { Card } from "@/components/ui/Card";
import { requireStudent } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Profile" };

export default async function ProfilePage() {
  const profile = await requireStudent();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-2xl font-bold sm:text-3xl">Profile</h1>
      <p className="mt-2 text-muted">Manage your personal information.</p>

      <Card className="mt-8 p-6 sm:p-8">
        <ProfileForm profile={profile} email={user?.email ?? ""} />
      </Card>
    </div>
  );
}
