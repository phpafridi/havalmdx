"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { models } from "@/lib/models";
import { submitEnquiry, type EnquiryType } from "@/lib/submit";
import { site } from "@/lib/site";
import { ArrowRight, Check } from "./icons";

export type Field =
  | { name: string; label: string; type: "text" | "email" | "tel" | "date" | "time"; required?: boolean; half?: boolean; placeholder?: string }
  | { name: string; label: string; type: "textarea"; required?: boolean; placeholder?: string }
  | { name: string; label: string; type: "select"; options: string[]; required?: boolean; half?: boolean }
  | { name: string; label: string; type: "radio"; options: string[]; required?: boolean }
  | { name: string; label: string; type: "consent"; required?: boolean }
  | { name: string; label: string; type: "vehicle"; required?: boolean; allowOther?: boolean }
  | { name: string; label: string; type: "variant" | "color"; required?: boolean; half?: boolean };

export type Section = { title: string; fields: Field[] };

const inputCls =
  "w-full rounded-xl border border-line bg-paper/60 px-4 py-3.5 text-[15px] outline-none transition placeholder:text-ink/35 focus:border-ink focus:bg-white focus:ring-4 focus:ring-ink/5";

const DEFAULT_COLORS = ["Onyx Black", "Stealth Grey", "Ivory White", "Other / Not sure"];

export default function LeadForm({
  type,
  sections,
  submitLabel,
  successTitle,
  successText,
}: {
  type: EnquiryType;
  sections: Section[];
  submitLabel: string;
  successTitle: string;
  successText: string;
}) {
  const [vehicle, setVehicle] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  // Pre-select a model from ?model=slug
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("model");
    if (!slug || !models.some((m) => m.slug === slug)) return;
    const t = setTimeout(() => setVehicle(slug), 0);
    return () => clearTimeout(t);
  }, []);

  const model = models.find((m) => m.slug === vehicle);
  const vehicleField = sections.flatMap((s) => s.fields).find((f) => f.type === "vehicle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!site.formsEnabled) return;
    if (vehicleField?.required && !vehicle) {
      setError("Please select a vehicle.");
      setStatus("error");
      document.getElementById("vehicle-picker")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const fd = new FormData(e.currentTarget);
    const data: Record<string, string> = {};
    fd.forEach((v, k) => (data[k] = String(v)));
    if (vehicleField) data[vehicleField.name] = model?.name ?? (vehicle === "other" ? "Other inquiry" : "");
    setStatus("sending");
    setError("");
    try {
      await submitEnquiry(type, data);
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError((err as Error).message);
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center py-14 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-haval text-white">
          <Check className="h-9 w-9" />
        </span>
        <h2 className="display mt-8 text-5xl">{successTitle}</h2>
        <p className="mt-4 max-w-md text-lg text-ink/60">{successText}</p>
        <p className="mt-2 text-ink/60">
          Need us sooner? Call{" "}
          <a href={site.phoneHref} className="font-semibold text-ink underline underline-offset-4">
            {site.phone}
          </a>
        </p>
        <Link href="/models" className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white hover:bg-haval">
          Explore models <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-10">
      {!site.formsEnabled && (
        <div className="flex flex-col gap-3 rounded-2xl bg-ink p-5 text-white sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-white/80">
            Online requests are temporarily unavailable. Please call us and our team will help you right away.
          </p>
          <a href={site.phoneHref} className="shrink-0 rounded-full bg-haval px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-haval-deep">
            Call {site.phone}
          </a>
        </div>
      )}
      <fieldset disabled={!site.formsEnabled} className="space-y-10 disabled:pointer-events-none disabled:opacity-50">
      {/* Honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {sections.map((section, si) => (
        <fieldset key={section.title} className="space-y-5">
          <legend className="mb-5 flex items-center gap-3 text-lg font-semibold">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs text-white">{si + 1}</span>
            {section.title}
          </legend>
          <div className="grid gap-4 sm:grid-cols-2">
            {section.fields.map((f) => {
              const full = !("half" in f && f.half);
              const req = f.required ? <span className="text-haval-deep">*</span> : null;

              if (f.type === "vehicle") {
                return (
                  <div key={f.name} id="vehicle-picker" className="sm:col-span-2">
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                      {models.map((m) => {
                        const on = vehicle === m.slug;
                        return (
                          <button
                            type="button"
                            key={m.slug}
                            onClick={() => setVehicle(m.slug)}
                            aria-pressed={on}
                            className={`group relative overflow-hidden rounded-2xl text-left ring-2 transition ${
                              on ? "ring-ink" : "ring-transparent hover:ring-line"
                            }`}
                          >
                            <div className="relative aspect-[16/10] bg-paper">
                              <Image src={m.card} alt="" fill sizes="220px" className="object-cover" />
                              {on && (
                                <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-ink text-white">
                                  <Check className="h-4 w-4" />
                                </span>
                              )}
                            </div>
                            <div className={`px-3 py-2.5 transition ${on ? "bg-ink text-white" : "bg-paper"}`}>
                              <p className="text-sm font-semibold">{m.short}</p>
                              <p className={`text-[11px] ${on ? "text-white/60" : "text-ink/50"}`}>{m.category}</p>
                            </div>
                          </button>
                        );
                      })}
                      {f.allowOther && (
                        <button
                          type="button"
                          onClick={() => setVehicle("other")}
                          aria-pressed={vehicle === "other"}
                          className={`flex min-h-24 items-center justify-center rounded-2xl border-2 border-dashed p-4 text-sm font-semibold transition ${
                            vehicle === "other" ? "border-ink bg-ink text-white" : "border-line text-ink/60 hover:border-ink/40"
                          }`}
                        >
                          Other inquiry
                        </button>
                      )}
                    </div>
                  </div>
                );
              }

              if (f.type === "variant" || f.type === "color") {
                const opts =
                  f.type === "variant"
                    ? (model?.variants.map((v) => (v.price ? `${v.name} — ${v.price}` : v.name)) ?? [])
                    : (model?.colors?.map((c) => c.name).concat("Other / Not sure") ?? DEFAULT_COLORS);
                return (
                  <label key={f.name} className={full ? "sm:col-span-2" : ""}>
                    <span className="mb-2 block text-sm font-medium">{f.label} {req}</span>
                    <select name={f.name} required={f.required} className={inputCls} disabled={!model} defaultValue="" key={vehicle}>
                      <option value="" disabled>
                        {model ? `Select ${f.type}` : "Select a vehicle first"}
                      </option>
                      {opts.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </label>
                );
              }

              if (f.type === "select") {
                return (
                  <label key={f.name} className={full ? "sm:col-span-2" : ""}>
                    <span className="mb-2 block text-sm font-medium">{f.label} {req}</span>
                    <select name={f.name} required={f.required} className={inputCls} defaultValue="">
                      <option value="" disabled>Select…</option>
                      {f.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </label>
                );
              }

              if (f.type === "textarea") {
                return (
                  <label key={f.name} className="sm:col-span-2">
                    <span className="mb-2 block text-sm font-medium">{f.label} {req}</span>
                    <textarea name={f.name} required={f.required} rows={5} placeholder={f.placeholder} className={inputCls} />
                  </label>
                );
              }

              if (f.type === "radio") {
                return (
                  <div key={f.name} className="sm:col-span-2">
                    <span className="mb-3 block text-sm font-medium">{f.label} {req}</span>
                    <div className="flex flex-wrap gap-2">
                      {f.options.map((o) => (
                        <label key={o} className="cursor-pointer">
                          <input type="radio" name={f.name} value={o} required={f.required} className="peer sr-only" />
                          <span className="block rounded-full border border-line px-5 py-2.5 text-sm transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-ink/10">
                            {o}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              }

              if (f.type === "consent") {
                return (
                  <label key={f.name} className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-ink/70 sm:col-span-2">
                    <input type="checkbox" name={f.name} value="yes" required={f.required} className="mt-1 h-4 w-4 shrink-0 accent-ink" />
                    {f.label}
                  </label>
                );
              }

              return (
                <label key={f.name} className={full ? "sm:col-span-2" : ""}>
                  <span className="mb-2 block text-sm font-medium">{f.label} {req}</span>
                  <input
                    name={f.name}
                    type={f.type}
                    required={f.required}
                    placeholder={"placeholder" in f ? f.placeholder : undefined}
                    autoComplete={autoComplete(f.name)}
                    className={inputCls}
                  />
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}

      {status === "error" && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 font-semibold text-white transition hover:bg-haval disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : submitLabel}
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </button>
      </fieldset>
    </form>
  );
}

function autoComplete(name: string) {
  return (
    {
      firstName: "given-name",
      lastName: "family-name",
      email: "email",
      phone: "tel",
      address: "street-address",
      city: "address-level2",
    } as Record<string, string>
  )[name];
}
