import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroSlider, { type Slide } from "@/components/HeroSlider";
import ChargeSimulator from "@/components/ChargeSimulator";
import ModelsGrid from "@/components/ModelsGrid";
import VisitUs from "@/components/VisitUs";
import { ArrowRight, Box, Key, Shield, Steering, Wrench } from "@/components/icons";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { getModel } from "@/lib/models";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "GWM Mardan | Haval, Tank & ORA Dealer in Mardan, KPK",
    description:
      "GWM Mardan — authorised Haval, Tank & ORA dealership in Mardan, KPK. Haval H6 PHEV, H6 HEV, Jolion, Tank 500 & ORA prices in Pakistan, test drives, online booking, service and genuine parts.",
    path: "/",
    keywords: ["Haval H6 PHEV price in Pakistan", "Haval H6 HEV price in Pakistan", "Haval Jolion price in Pakistan", "Haval Peshawar", "Haval Swat", "Haval Charsadda", "Haval Swabi", "Haval Nowshera"],
  }),
  title: { absolute: "GWM Mardan | Haval, Tank & ORA Dealer in Mardan, KPK" },
};

const slides: Slide[] = [
  {
    image: "/images/models/haval-h6-hev/hero.webp",
    eyebrow: "Hybrid Electric SUV",
    title: "Haval H6",
    accent: "HEV",
    badge: "/images/brand/badge-h6-hev.webp",
    text: "Self-charging hybrid power. No plugs, no compromises.",
    href: "/models/haval-h6-hev",
    cta: "Explore H6 HEV",
  },
  {
    image: "/images/models/haval-h6-phev/hero.webp",
    eyebrow: "Plug-in Hybrid SUV",
    title: "Haval H6",
    accent: "PHEV",
    badge: "/images/brand/badge-h6-phev.webp",
    text: "The future is plugged in — up to 1000 km combined range.",
    href: "/models/haval-h6-phev",
    cta: "Explore H6 PHEV",
  },
  {
    image: "/images/home/tank.webp",
    eyebrow: "Luxury Large SUV",
    title: "Tank",
    accent: "500",
    text: "Body-on-frame strength, first-class comfort. Command every terrain.",
    href: "/models/tank-500-hev",
    cta: "Explore Tank 500",
  },
  {
    image: "/images/models/haval-jolion/hero.webp",
    eyebrow: "Compact SUV",
    title: "Haval",
    accent: "Jolion",
    text: "The ideal SUV for city streets and weekend escapes.",
    href: "/models/haval-jolion",
    cta: "Explore Jolion",
  },
  {
    image: "/images/models/ora-07/hero.webp",
    eyebrow: "Electric Sedan",
    title: "ORA",
    accent: "07",
    text: "Fully electric, with a sense of style.",
    href: "/models/ora-07",
    cta: "Explore ORA 07",
  },
  {
    image: "/images/models/haval-h6-gt/hero.webp",
    eyebrow: "Sport SUV",
    title: "Haval H6",
    accent: "GT",
    text: "Coupé attitude with genuine SUV capability.",
    href: "/models/haval-h6-gt",
    cta: "Explore H6 GT",
  },
];

const quick = [
  { title: "Book a Test Drive", text: "Feel it for yourself", href: "/test-drive", Icon: Steering },
  { title: "Reserve Your Vehicle", text: "Book online in minutes", href: "/book-now", Icon: Key },
  { title: "Book a Service", text: "Factory-trained technicians", href: "/after-sales#service", Icon: Wrench },
  { title: "Request a Part", text: "100% genuine GWM parts", href: "/after-sales#parts", Icon: Box },
];

export default function Home() {
  const phev = getModel("haval-h6-phev")!;
  return (
    <>
      <h1 className="sr-only">GWM Mardan — authorised Haval, Tank &amp; ORA dealership in Mardan, Khyber Pakhtunkhwa</h1>
      <HeroSlider slides={slides} />

      {/* Quick actions */}
      <section className="relative z-10 bg-ink">
        <div className="container-x">
          <div className="-mt-px grid grid-cols-2 overflow-hidden rounded-b-3xl bg-white ring-1 ring-line lg:grid-cols-4">
            {quick.map(({ title, text, href, Icon }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col items-center gap-3 border-line p-4 text-center transition odd:border-r hover:bg-ink hover:text-white sm:flex-row sm:gap-4 sm:p-5 sm:text-left md:p-7 lg:border-r lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-paper text-ink transition group-hover:bg-haval group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-tight sm:text-base">{title}</span>
                  <span className="mt-1 hidden text-sm text-ink/50 transition group-hover:text-white/60 sm:block">{text}</span>
                </span>
                <ArrowRight className="ml-auto hidden h-4 w-4 shrink-0 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100 md:block" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ChargeSimulator />

      {/* Range */}
      <section id="range" className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Discover the range</Eyebrow>
              <h2 className="display mt-5 text-5xl sm:text-7xl">The GWM line-up</h2>
            </div>
            <ButtonLink href="/models" variant="outline-dark" className="hidden md:inline-flex">View all models</ButtonLink>
          </div>
          <ModelsGrid />
          <ButtonLink href="/models" variant="outline-dark" className="mt-8 w-full md:hidden">View all models</ButtonLink>
        </div>
      </section>

      {/* Featured: H6 PHEV */}
      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-haval/20 blur-[140px]" />
        <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <Eyebrow light>Featured · Plug-in Hybrid</Eyebrow>
            <Image src="/images/brand/badge-h6-phev.webp" alt="Haval H6 PHEV" width={1200} height={66} className="mt-8 h-auto w-full max-w-lg" />
            <p className="mt-8 max-w-lg text-lg leading-8 text-white/65">{phev.intro}</p>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
              {[
                ["1000", "km", "Combined range"],
                ["100", "km", "Pure EV range"],
                ["360", "HP", "System power"],
                ["760", "Nm", "Torque"],
              ].map(([n, u, l]) => (
                <div key={l} className="bg-ink p-6">
                  <dt className="text-sm text-white/50">{l}</dt>
                  <dd className="display mt-2 text-5xl">
                    {n}
                    <span className="ml-1 text-2xl text-haval">{u}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/models/haval-h6-phev" variant="light">Explore H6 PHEV</ButtonLink>
              <ButtonLink href="/book-now?model=haval-h6-phev" variant="outline-light">Reserve now</ButtonLink>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={phev.gallery[0]?.src ?? phev.card} alt="Haval H6 PHEV" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-5 text-ink shadow-2xl md:-left-10">
              <p className="text-xs uppercase tracking-[0.2em] text-ink/50">Ex-factory from</p>
              <p className="display mt-1 text-3xl">{phev.variants[1].price}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="relative overflow-hidden bg-ink">
        <Image src="/images/models/tank-500-phev/hero.webp" alt="" fill sizes="100vw" className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink/80" />
        <div className="container-x relative py-32 text-center text-white md:py-44">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Our philosophy</p>
          <blockquote className="display mx-auto mt-6 max-w-5xl text-5xl sm:text-7xl lg:text-8xl">
            “Improving little by little, every day.”
          </blockquote>
          <p className="mx-auto mt-8 max-w-xl text-lg text-white/70">
            A simple idea that drives every GWM vehicle — and the way we look after every customer in Mardan.
          </p>
        </div>
      </section>

      {/* After sales */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>After sales</Eyebrow>
              <h2 className="display mt-5 text-5xl sm:text-7xl">Care that keeps going</h2>
            </div>
            <ButtonLink href="/after-sales" variant="outline-dark">All services</ButtonLink>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { Icon: Wrench, title: "Periodic Service", text: "Book maintenance online, choose your date, and let factory-trained technicians handle the rest.", href: "/after-sales#service" },
              { Icon: Shield, title: "Warranty", text: "Understand your coverage and keep your vehicle protected throughout its journey.", href: "/after-sales#warranty" },
              { Icon: Box, title: "Genuine Parts", text: "Request the exact part you need. Genuine components for optimal performance and reliability.", href: "/after-sales#parts" },
            ].map(({ Icon, title, text, href }) => (
              <Link key={title} href={href} className="group rounded-3xl bg-white p-8 ring-1 ring-line transition duration-500 hover:-translate-y-1 hover:bg-ink hover:text-white">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-paper text-ink transition group-hover:bg-haval group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-10 text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-ink/60 transition group-hover:text-white/65">{text}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                  Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <VisitUs />
    </>
  );
}
