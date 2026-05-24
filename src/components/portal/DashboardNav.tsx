"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: "⌂" },
  { href: "/dashboard/courses", label: "My Courses", icon: "📚" },
  { href: "/dashboard/materials", label: "Study Materials", icon: "📄" },
  { href: "/dashboard/notices", label: "Notices", icon: "📢" },
  { href: "/dashboard/fees", label: "Fees", icon: "💳" },
  { href: "/dashboard/profile", label: "Profile", icon: "👤" },
];

export function DashboardNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {links.map((link) => {
        const active =
          link.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-white"
                : "text-foreground/80 hover:bg-surface-alt hover:text-primary"
            )}
          >
            <span aria-hidden className="text-base">{link.icon}</span>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
