import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import LeadForm, { type Section } from "@/components/LeadForm";
import { Box, Check, Gear, Shield, Wrench } from "@/components/icons";
import { Eyebrow, PageHero } from "@/components/ui";
import { models } from "@/lib/models";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Haval Service, Warranty & Genuine Parts in Mardan",
  description:
    "Book a Haval, Tank or ORA service in Mardan, get warranty support and order genuine GWM spare parts. Factory-trained technicians for petrol, hybrid and EV models.",
  path: "/after-sales",
  keywords: ["Haval service Mardan", "Haval workshop Mardan", "Haval spare parts", "Haval genuine parts Pakistan", "Haval warranty", "hybrid car service KPK"],
  image: "/images/models/tank-500-hev/exterior.webp",
});

const modelNames = models.map((m) => m.name);

const serviceForm: Section[] = [
  {
    title: "Your vehicle",
    fields: [
      { name: "model", label: "Model", type: "select", options: modelNames, required: true, half: true },
      { name: "registration", label: "Registration number", type: "text", required: true, half: true },
      { name: "mileage", label: "Current mileage (km)", type: "text", half: true },
      { name: "serviceType", label: "Service type", type: "select", options: ["Periodic maintenance", "Repair / diagnosis", "Warranty claim", "Body & paint", "Other"], required: true, half: true },
    ],
  },
  {
    title: "Appointment",
    fields: [
      { name: "firstName", label: "First name", type: "text", required: true, half: true },
      { name: "lastName", label: "Last name", type: "text", required: true, half: true },
      { name: "phone", label: "Phone number", type: "tel", required: true, half: true },
      { name: "email", label: "Email address", type: "email", half: true },
      { name: "date", label: "Preferred date", type: "date", required: true, half: true },
      { name: "time", label: "Preferred time", type: "time", half: true },
      { name: "notes", label: "Describe any issues", type: "textarea" },
    ],
  },
];

const partsForm: Section[] = [
  {
    title: "Part details",
    fields: [
      { name: "model", label: "Model", type: "select", options: modelNames, required: true, half: true },
      { name: "vin", label: "VIN / chassis number", type: "text", half: true },
      { name: "part", label: "Part name or number", type: "text", required: true },
      { name: "firstName", label: "First name", type: "text", required: true, half: true },
      { name: "lastName", label: "Last name", type: "text", required: true, half: true },
      { name: "phone", label: "Phone number", type: "tel", required: true, half: true },
      { name: "email", label: "Email address", type: "email", half: true },
      { name: "notes", label: "Additional information", type: "textarea" },
    ],
  },
];

export default function AfterSalesPage() {
  return (
    <>
      <PageHero
        image="/images/models/tank-500-hev/exterior.webp"
        eyebrow="After sales"
        title={
          <>
            Care that <span className="text-haval-gradient">keeps going</span>
          </>
        }
        text="Factory-trained technicians, genuine parts and a team that knows your GWM inside out."
      />

      {/* Pillars */}
      <section className="bg-paper py-20">
        <div className="container-x grid gap-5 md:grid-cols-4">
          {[
            { Icon: Wrench, t: "Expert technicians", d: "Trained on Haval, Tank and ORA vehicles." },
            { Icon: Box, t: "Genuine parts", d: "The right components, built for your car." },
            { Icon: Gear, t: "Hybrid & EV ready", d: "Equipped for HEV, PHEV and electric models." },
            { Icon: Shield, t: "Warranty support", d: "We handle warranty claims for you." },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="rounded-3xl bg-white p-7 ring-1 ring-line">
              <Icon className="h-7 w-7 text-haval-deep" />
              <h3 className="mt-6 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/60">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Service */}
      <section id="service" className="scroll-mt-28 bg-white py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>Book a service</Eyebrow>
            <h2 className="display mt-5 text-5xl sm:text-6xl">Enjoy peace of mind</h2>
            <p className="mt-6 text-lg leading-8 text-ink/60">
              Schedule maintenance online, choose a date that works for you and make sure your vehicle gets expert care from our
              service team.
            </p>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src="/images/models/tank-500-hev/g1.webp" alt="" fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="rounded-3xl bg-paper p-6 ring-1 ring-line sm:p-10">
            <LeadForm
              type="service"
              sections={serviceForm}
              submitLabel="Request appointment"
              successTitle="Appointment requested"
              successText="Thanks! Our service advisor will call you to confirm your appointment."
            />
          </div>
        </div>
      </section>

      {/* Warranty */}
      <section id="warranty" className="scroll-mt-28 bg-ink py-24 text-white md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src="/images/models/haval-h6-hev/g9.webp" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <Eyebrow light>Warranty</Eyebrow>
            <h2 className="display mt-5 text-5xl sm:text-6xl">Protected throughout its journey</h2>
            <p className="mt-6 text-lg leading-8 text-white/65">
              Every new GWM comes with manufacturer warranty cover. Our team will explain exactly what is covered for your model,
              help you keep your service record up to date, and handle any warranty claim on your behalf.
            </p>
            <ul className="mt-8 space-y-3">
              {["Vehicle warranty from the manufacturer", "Support for hybrid & EV components", "Warranty claims handled at our workshop", "Keep your warranty valid with scheduled servicing"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-white/85">
                  <Check className="h-5 w-5 shrink-0 text-haval" /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-white/45">
              Coverage periods vary by model. Call {site.phone} for the terms that apply to your vehicle.
            </p>
          </div>
        </div>
      </section>

      {/* Parts */}
      <section id="parts" className="scroll-mt-28 bg-paper py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>Request a part</Eyebrow>
            <h2 className="display mt-5 text-5xl sm:text-6xl">Need a part?</h2>
            <p className="mt-6 text-lg leading-8 text-ink/60">
              Request the genuine parts you need for your GWM. Our parts team will find the right component, confirm price and
              availability, and let you know when it is ready.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 ring-1 ring-line sm:p-10">
            <LeadForm
              type="parts"
              sections={partsForm}
              submitLabel="Request part"
              successTitle="Request received"
              successText="Thanks! Our parts team will contact you with price and availability."
            />
          </div>
        </div>
      </section>
    </>
  );
}
