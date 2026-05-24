"use client";

import { createClient } from "@/lib/supabase/client";
import { DeleteButton } from "@/components/admin/DeleteButton";

export function PaymentDelete({ id }: { id: string }) {
  return (
    <DeleteButton
      onDelete={async () => {
        const supabase = createClient();
        const { error } = await supabase.from("payments").delete().eq("id", id);
        if (error) throw error;
      }}
    />
  );
}
