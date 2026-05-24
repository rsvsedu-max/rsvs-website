"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import type { Course, CourseMode } from "@/types/database";

const inputClass =
  "mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

interface CourseFormProps {
  course?: Course;
}

export function CourseForm({ course }: CourseFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const syllabusText = course?.syllabus?.join("\n") ?? "";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const slug = (fd.get("slug") as string).trim().toLowerCase().replace(/\s+/g, "-");
    const payload = {
      slug,
      title: fd.get("title") as string,
      short_description: fd.get("short_description") as string,
      description: fd.get("description") as string,
      mode: fd.get("mode") as CourseMode,
      duration: (fd.get("duration") as string) || null,
      fee: (fd.get("fee") as string) || null,
      image_url: (fd.get("image_url") as string) || null,
      featured: fd.get("featured") === "on",
      syllabus: (fd.get("syllabus") as string)
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    const supabase = createClient();
    const { error } = course
      ? await supabase.from("courses").update(payload).eq("id", course.id)
      : await supabase.from("courses").insert(payload);

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }
    router.push("/admin/courses");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 rounded-xl border border-border bg-surface p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium">Slug *</label>
          <input name="slug" required defaultValue={course?.slug} className={inputClass} />
        </div>
        <div>
          <label className="text-sm font-medium">Mode *</label>
          <select name="mode" defaultValue={course?.mode ?? "offline"} className={inputClass}>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
            <option value="career">Career</option>
          </select>
        </div>
      </div>
      <div>
        <label className="text-sm font-medium">Title *</label>
        <input name="title" required defaultValue={course?.title} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Short description *</label>
        <input name="short_description" required defaultValue={course?.short_description} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Description *</label>
        <textarea name="description" required rows={4} defaultValue={course?.description} className={inputClass} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium">Duration</label>
          <input name="duration" defaultValue={course?.duration ?? ""} className={inputClass} />
        </div>
        <div>
          <label className="text-sm font-medium">Fee</label>
          <input name="fee" defaultValue={course?.fee ?? ""} className={inputClass} />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium">Image URL</label>
        <input name="image_url" defaultValue={course?.image_url ?? ""} className={inputClass} />
      </div>
      <div>
        <label className="text-sm font-medium">Syllabus (one item per line)</label>
        <textarea name="syllabus" rows={4} defaultValue={syllabusText} className={inputClass} />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input name="featured" type="checkbox" defaultChecked={course?.featured} />
        Featured on homepage
      </label>
      <Button type="submit" disabled={loading}>{loading ? "Saving…" : "Save course"}</Button>
    </form>
  );
}
