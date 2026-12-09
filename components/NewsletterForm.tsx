"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { submitEnquiry } from "@/lib/submit";
import { ArrowRight, Check } from "./icons";

export default function NewsletterForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!site.formsEnabled) return;
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    setState("sending");
    try {
      await submitEnquiry("newsletter", { email });
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p className="flex items-center gap-3 text-lg text-white/80">
        <Check className="h-6 w-6 text-haval" /> Thanks — you&apos;re on the list.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full">
      <fieldset disabled={!site.formsEnabled} className="disabled:opacity-50">
      <div className="flex rounded-full bg-white/[0.06] p-1.5 ring-1 ring-white/15 focus-within:ring-haval">
        <input
          type="email"
          name="email"
          required
          placeholder="Your email address"
          aria-label="Email address"
          className="w-full min-w-0 flex-1 bg-transparent px-5 text-white outline-none placeholder:text-white/40"
        />
        <button
          disabled={state === "sending"}
          className="flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 sm:px-6 text-sm font-semibold text-ink transition hover:bg-haval hover:text-white disabled:opacity-60"
        >
          Subscribe <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      </fieldset>
      {!site.formsEnabled && <p className="mt-3 text-sm text-white/50">Newsletter signup is temporarily unavailable.</p>}
      {state === "error" && <p className="mt-3 text-sm text-red-300">Couldn&apos;t subscribe right now. Please try again.</p>}
    </form>
  );
}
