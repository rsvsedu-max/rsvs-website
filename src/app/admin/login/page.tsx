import { Suspense } from "react";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata = { title: "Admin Login" };

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-full flex-col bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <Suspense fallback={<p className="text-muted">Loading…</p>}>
          <AdminLoginForm />
        </Suspense>
      </main>
    </div>
  );
}
