"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { AdminNav } from "@/components/admin/AdminNav";
import { SignOutButton } from "@/components/portal/SignOutButton";
import type { Profile } from "@/types/student";

interface AdminShellProps {
  profile: Profile;
  children: React.ReactNode;
}

export function AdminShell({ profile, children }: AdminShellProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-full bg-background">
      <aside className="hidden w-64 shrink-0 border-r border-border bg-surface lg:flex lg:flex-col">
        <div className="border-b border-border p-5">
          <Logo variant="sidebar" href="/admin" />
          <p className="mt-2 text-xs font-medium text-accent-dark">Admin Panel</p>
          <p className="mt-1 truncate text-xs text-muted">{profile.full_name}</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <AdminNav />
        </div>
        <div className="border-t border-border p-4">
          <SignOutButton />
        </div>
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <aside className="relative flex h-full w-72 flex-col bg-surface shadow-xl">
            <div className="flex items-center justify-between border-b border-border p-4">
              <Logo variant="sidebar" href="/admin" />
              <button type="button" className="p-2" onClick={() => setOpen(false)}>✕</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <AdminNav onNavigate={() => setOpen(false)} />
            </div>
            <div className="border-t border-border p-4">
              <SignOutButton />
            </div>
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-surface px-4 py-3 sm:px-6">
          <button
            type="button"
            className="rounded-lg border border-border p-2 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
          <span className="text-sm font-medium lg:hidden">Admin</span>
          <Link href="/" className="text-xs text-muted hover:text-primary">
            View public site →
          </Link>
        </header>
        <div className="flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
