"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import type { Inquiry } from "@/types/admin";

const inputClass =
  "mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

export function InquiryPanel({ inquiry }: { inquiry: Inquiry }) {
  const router = useRouter();
  const [reply, setReply] = useState(inquiry.admin_reply ?? "");
  const [loading, setLoading] = useState(false);

  async function save(status: Inquiry["status"]) {
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("inquiries")
      .update({
        admin_reply: reply || null,
        status,
        replied_at: reply ? new Date().toISOString() : inquiry.replied_at,
      })
      .eq("id", inquiry.id);

    if (error) alert(error.message);
    else router.refresh();
    setLoading(false);
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
      <div>
        <p className="text-sm text-muted">From</p>
        <p className="font-medium">{inquiry.name} &lt;{inquiry.email}&gt;</p>
      </div>
      <div>
        <p className="text-sm text-muted">Subject</p>
        <p className="font-medium">{inquiry.subject}</p>
      </div>
      <div>
        <p className="text-sm text-muted">Message</p>
        <p className="whitespace-pre-wrap text-sm">{inquiry.message}</p>
      </div>
      <div>
        <label className="text-sm font-medium">Your reply</label>
        <textarea
          rows={4}
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          className={inputClass}
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" disabled={loading} onClick={() => save("replied")}>
          Send reply
        </Button>
        <Button size="sm" variant="outline" disabled={loading} onClick={() => save("resolved")}>
          Mark resolved
        </Button>
      </div>
      <p className="text-xs text-muted">Status: {inquiry.status}</p>
    </div>
  );
}
