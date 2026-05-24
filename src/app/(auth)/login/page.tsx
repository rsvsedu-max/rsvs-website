import { Suspense } from "react";
import { LoginForm } from "@/components/portal/LoginForm";

export const metadata = {
  title: "Student Login",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <LoginForm />
    </Suspense>
  );
}
