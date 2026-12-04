"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_FORM_ENDPOINT, profile } from "@/content/site";

type State = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 w-full border-0 border-b border-line-strong bg-transparent px-0 py-2.5 font-sans text-base normal-case tracking-normal text-fg placeholder:text-fg-muted transition-colors focus:border-accent focus:outline-none focus-visible:outline-none";
const label = "block eyebrow text-fg-muted";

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
    <form onSubmit={onSubmit} className="space-y-8" aria-describedby="form-status">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className={label}>
          Name
          <input name="name" type="text" required autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className={label}>
        Subject
        <input name="subject" type="text" required className={field} />
      </label>
      <label className={label}>
        Message
        <textarea name="message" required rows={4} className={`${field} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-5 pt-2">
        <button
          type="submit"
          disabled={state === "sending"}
          className="inline-flex h-11 items-center justify-center rounded-md bg-fg px-5 text-sm font-medium text-bg transition-colors duration-200 hover:bg-accent disabled:cursor-wait disabled:opacity-60"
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
