"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_FORM_ENDPOINT, profile } from "@/content/site";

type State = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-md border border-line bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted transition-colors focus:border-accent focus:outline-none";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-line bg-surface p-5 sm:p-6" aria-describedby="form-status">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-fg-secondary">
          Name
          <input name="name" type="text" required autoComplete="name" className={`${field} mt-1.5`} />
        </label>
        <label className="block text-sm text-fg-secondary">
          Email
          <input name="email" type="email" required autoComplete="email" className={`${field} mt-1.5`} />
        </label>
      </div>
      <label className="block text-sm text-fg-secondary">
        Subject
        <input name="subject" type="text" required className={`${field} mt-1.5`} />
      </label>
      <label className="block text-sm text-fg-secondary">
        Message
        <textarea name="message" required rows={5} className={`${field} mt-1.5 resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending"}
          className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent-strong disabled:cursor-wait disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Send message"}
        </button>
        <p id="form-status" role="status" className="text-sm">
          {state === "sent" && <span className="text-accent">Thanks, your message was sent. I&apos;ll reply by email.</span>}
          {state === "error" && (
            <span className="text-warn">
              Something went wrong. Please email me at{" "}
              <a className="underline" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              .
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
