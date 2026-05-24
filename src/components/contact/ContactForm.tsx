"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

const inputClass =
  "mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const fd = new FormData(form);

    const supabase = createClient();
    const { error: insertError } = await supabase.from("inquiries").insert({
      name: fd.get("name") as string,
      email: fd.get("email") as string,
      subject: fd.get("subject") as string,
      message: fd.get("message") as string,
    });

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
      return;
    }

    setSent(true);
    form.reset();
    setLoading(false);
  }

  if (sent) {
    return (
      <div className="rounded-xl bg-green-50 p-6 text-green-800">
        <p className="font-medium">Message sent!</p>
        <p className="mt-1 text-sm">We will get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="text-sm font-medium">Name</label>
        <input id="name" name="name" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="contact_email" className="text-sm font-medium">Email</label>
        <input id="contact_email" name="email" type="email" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="subject" className="text-sm font-medium">Subject</label>
        <input id="subject" name="subject" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="contact_message" className="text-sm font-medium">Message</label>
        <textarea id="contact_message" name="message" rows={4} required className={inputClass} />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
