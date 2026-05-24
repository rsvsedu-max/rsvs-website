"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface DeleteButtonProps {
  onDelete: () => Promise<void>;
  label?: string;
}

export function DeleteButton({ onDelete, label = "Delete" }: DeleteButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    if (!confirm(`Are you sure you want to ${label.toLowerCase()}?`)) return;
    setLoading(true);
    try {
      await onDelete();
      router.refresh();
    } catch (e) {
      alert(e instanceof Error ? e.message : "Delete failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="text-sm font-medium text-red-600 hover:underline disabled:opacity-50"
    >
      {loading ? "…" : label}
    </button>
  );
}
