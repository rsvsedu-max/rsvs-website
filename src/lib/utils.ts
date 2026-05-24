import type { Course } from "@/types/database";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function parseSyllabus(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  return [];
}

export function normalizeCourse(row: Record<string, unknown>): Course {
  return {
    ...(row as unknown as Course),
    syllabus: parseSyllabus(row.syllabus),
  };
}

export const modeLabels: Record<string, string> = {
  online: "Online",
  offline: "Offline",
  career: "Career",
};
