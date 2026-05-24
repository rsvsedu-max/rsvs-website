"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Course } from "@/types/database";

interface RegistrationFormProps {
  courses: Pick<Course, "slug" | "title">[];
}

const inputClass =
  "mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

export function RegistrationForm({ courses }: RegistrationFormProps) {
  const searchParams = useSearchParams();
  const defaultCourse = searchParams.get("course") ?? "";
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Registration failed");
      }

      setStatus("success");
      setMessage("Thank you! Your registration has been submitted successfully.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="full_name" className="text-sm font-medium text-foreground">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input id="full_name" name="full_name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email <span className="text-red-500">*</span>
          </label>
          <input id="email" name="email" type="email" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-medium text-foreground">
            Phone <span className="text-red-500">*</span>
          </label>
          <input id="phone" name="phone" type="tel" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="date_of_birth" className="text-sm font-medium text-foreground">
            Date of Birth
          </label>
          <input id="date_of_birth" name="date_of_birth" type="date" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="address" className="text-sm font-medium text-foreground">
          Address
        </label>
        <textarea id="address" name="address" rows={2} className={inputClass} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="course_slug" className="text-sm font-medium text-foreground">
            Course
          </label>
          <select
            id="course_slug"
            name="course_slug"
            className={inputClass}
            defaultValue={defaultCourse}
          >
            <option value="">Select a course</option>
            {courses.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="qualification" className="text-sm font-medium text-foreground">
            Highest Qualification
          </label>
          <input id="qualification" name="qualification" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="documents" className="text-sm font-medium text-foreground">
          Upload Documents (ID, marksheet — PDF/JPG, max 5MB each)
        </label>
        <input
          id="documents"
          name="documents"
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png"
          className="mt-1 block w-full text-sm text-muted file:mr-4 file:rounded-lg file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-primary-dark"
        />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-foreground">
          Message
        </label>
        <textarea id="message" name="message" rows={3} className={inputClass} />
      </div>

      {message && (
        <p
          className={`rounded-lg px-4 py-3 text-sm ${
            status === "success"
              ? "bg-green-50 text-green-800"
              : status === "error"
                ? "bg-red-50 text-red-800"
                : ""
          }`}
          role="alert"
        >
          {message}
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === "loading"}>
        {status === "loading" ? "Submitting…" : "Submit Registration"}
      </Button>
    </form>
  );
}
