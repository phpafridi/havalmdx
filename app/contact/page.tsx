import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { socials } from "@/components/Footer";
import LeadForm, { type Section } from "@/components/LeadForm";
import VisitUs from "@/components/VisitUs";
import { FormShell } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact GWM Mardan",
  description: `Contact GWM Mardan, your Haval, Tank & ORA dealer in Mardan. Call ${site.phone}, email ${site.email} or visit our showroom.`,
  path: "/contact",
  keywords: ["GWM Mardan contact", "Haval Mardan phone number", "Haval showroom address Mardan", "Haval dealer near me"],
});

const sections: Section[] = [
  {
    title: "Personal information",
    fields: [
      { name: "firstName", label: "First name", type: "text", required: true, half: true },
      { name: "lastName", label: "Last name", type: "text", required: true, half: true },
      { name: "phone", label: "Phone number", type: "tel", required: true, half: true },
      { name: "email", label: "Email address", type: "email", required: true, half: true },
      { name: "city", label: "City", type: "text", half: true },
      { name: "subject", label: "Subject", type: "text", required: true, half: true },
      { name: "message", label: "Your message", type: "textarea", required: true },
    ],
  },
  { title: "Which vehicle is this about?", fields: [{ name: "vehicle", label: "Vehicle", type: "vehicle", allowOther: true }] },
];

export default function ContactPage() {
  return (
    <>
      <FormShell
        eyebrow="Contact"
        title={
          <>
            Get in <span className="text-haval-gradient">touch</span>
          </>
        }
        text="Questions about a model, pricing, finance or your service? Send us a message and our team will get back to you."
        aside={
          <div className="mt-10 space-y-4">
            <a href={site.phoneHref} className="block rounded-2xl bg-white p-5 ring-1 ring-line transition hover:ring-ink">
              <span className="text-xs uppercase tracking-[0.2em] text-ink/50">Call us</span>
              <span className="mt-1 block text-2xl font-semibold">{site.phone}</span>
            </a>
            <a href={`mailto:${site.email}`} className="block rounded-2xl bg-white p-5 ring-1 ring-line transition hover:ring-ink">
              <span className="text-xs uppercase tracking-[0.2em] text-ink/50">Email us</span>
              <span className="mt-1 block text-2xl font-semibold">{site.email}</span>
            </a>
            <div className="flex gap-2 pt-2">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white transition hover:bg-haval">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        }
      >
        <LeadForm
          type="contact"
          sections={sections}
          submitLabel="Send message"
          successTitle="Message sent"
          successText="Thanks for reaching out. We'll get back to you as soon as possible."
        />
      </FormShell>
      <VisitUs />
    </>
  );
}
