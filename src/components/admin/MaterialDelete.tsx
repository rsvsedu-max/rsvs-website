"use client";

import { createClient } from "@/lib/supabase/client";
import { DeleteButton } from "@/components/admin/DeleteButton";

export function MaterialDelete({ id }: { id: string }) {
  return (
    <DeleteButton
      onDelete={async () => {
        const supabase = createClient();
        const { error } = await supabase.from("study_materials").delete().eq("id", id);
        if (error) throw error;
      }}
    />
  );
}
