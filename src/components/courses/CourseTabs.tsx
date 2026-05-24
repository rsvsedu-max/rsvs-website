"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import type { CourseMode } from "@/types/database";

const tabs: { id: CourseMode | "all"; label: string }[] = [
  { id: "all", label: "All Courses" },
  { id: "online", label: "Online" },
  { id: "offline", label: "Offline" },
  { id: "career", label: "Career" },
];

export function CourseTabs() {
  const searchParams = useSearchParams();
  const active = (searchParams.get("mode") as CourseMode | null) ?? "all";

  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {tabs.map((tab) => {
        const href = tab.id === "all" ? "/courses" : `/courses?mode=${tab.id}`;
        const isActive = active === tab.id || (tab.id === "all" && !searchParams.get("mode"));

        return (
          <Link
            key={tab.id}
            href={href}
            role="tab"
            aria-selected={isActive}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              isActive
                ? "bg-primary text-white shadow-sm"
                : "bg-surface-alt text-foreground hover:bg-primary/10 hover:text-primary"
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
