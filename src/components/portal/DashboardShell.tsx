"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { DashboardNav } from "@/components/portal/DashboardNav";
import { SignOutButton } from "@/components/portal/SignOutButton";
import type { Profile } from "@/types/student";

interface DashboardShellProps {
  profile: Profile;
  children: React.ReactNode;
}

export function DashboardShell({ profile, children }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-full bg-background">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border bg-surface lg:flex lg:flex-col">
        <div className="border-b border-border p-5">
          <Logo variant="sidebar" href="/dashboard" />
          <p className="mt-3 truncate text-xs text-muted">{profile.full_name}</p>
        </div>
        <div className="flex-1 p-4">
          <DashboardNav />
        </div>
        <div className="border-t border-border p-4">
          <SignOutButton />
        </div>
      </aside>

      {/* Mobile drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close menu"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative flex h-full w-72 max-w-[85vw] flex-col bg-surface shadow-xl">
            <div className="flex items-center justify-between border-b border-border p-4">
              <Logo variant="sidebar" href="/dashboard" />
              <button
                type="button"
                className="rounded-lg p-2 hover:bg-surface-alt"
                onClick={() => setSidebarOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <DashboardNav onNavigate={() => setSidebarOpen(false)} />
            </div>
            <div className="border-t border-border p-4">
              <SignOutButton />
            </div>
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-surface/95 px-4 py-3 backdrop-blur sm:px-6">
          <button
            type="button"
            className="rounded-lg border border-border p-2 lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <p className="truncate text-sm font-medium lg:hidden">{profile.full_name}</p>
          <Link href="/" className="text-xs text-muted hover:text-primary sm:text-sm">
            ← Public site
          </Link>
        </header>
        <div className="flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
