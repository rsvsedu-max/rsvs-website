"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/students", label: "Students", icon: "🎓" },
  { href: "/admin/courses", label: "Courses", icon: "📚" },
  { href: "/admin/materials", label: "Study Materials", icon: "📄" },
  { href: "/admin/notices", label: "Notices", icon: "📢" },
  { href: "/admin/gallery", label: "Gallery", icon: "🖼️" },
  { href: "/admin/fees", label: "Fees & Payments", icon: "💳" },
  { href: "/admin/inquiries", label: "Inquiries", icon: "✉️" },
  { href: "/admin/applications", label: "Applications", icon: "📋" },
  { href: "/admin/export", label: "Export Data", icon: "📥" },
];

export function AdminNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {links.map((link) => {
        const active =
          link.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium",
              active ? "bg-primary text-white" : "text-foreground/80 hover:bg-surface-alt"
            )}
          >
            <span aria-hidden>{link.icon}</span>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
