"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import type { Application } from "@/types/admin";

export function ApplicationActions({ application }: { application: Application }) {
  const router = useRouter();

  async function updateStatus(status: string) {
    const supabase = createClient();
    const { error } = await supabase
      .from("registrations")
      .update({ status })
      .eq("id", application.id);
    if (error) alert(error.message);
    else router.refresh();
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" variant="secondary" onClick={() => updateStatus("approved")}>
        Approve
      </Button>
      <Button size="sm" variant="outline" onClick={() => updateStatus("rejected")}>
        Reject
      </Button>
      <Button size="sm" variant="ghost" onClick={() => updateStatus("pending")}>
        Reset to pending
      </Button>
      <span className="ml-2 self-center text-sm text-muted">Current: {application.status}</span>
    </div>
  );
}
