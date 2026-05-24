"use client";

import { createClient } from "@/lib/supabase/client";
import { DeleteButton } from "@/components/admin/DeleteButton";

export function CourseDelete({ id }: { id: string }) {
  return (
    <DeleteButton
      onDelete={async () => {
        const supabase = createClient();
        const { error } = await supabase.from("courses").delete().eq("id", id);
        if (error) throw error;
      }}
    />
  );
}
