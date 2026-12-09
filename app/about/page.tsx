import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import VisitUs from "@/components/VisitUs";
import { ArrowRight, Bolt, Box, Shield, Wrench, Key } from "@/components/icons";
import { Eyebrow, PageHero } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "About GWM Mardan — Authorised Haval Dealership",
  description:
    "About GWM Mardan, the authorised Haval, Tank and ORA 3S dealership (sales, service, spares) in Mardan, and GWM's partnership with Sazgar in Pakistan.",
  path: "/about",
  keywords: ["about GWM Mardan", "Great Wall Motors Pakistan", "Sazgar GWM", "authorised Haval dealer"],
  image: "/images/models/haval-h6-phev/hero.webp",
});

const brands = [
  { name: "HAVAL", text: "Intelligent, family-focused SUVs — from the compact Jolion to the H6 hybrid range.", image: "/images/models/haval-h6/card.webp", href: "/models/haval-h6" },
  { name: "TANK", text: "Luxury off-roaders with body-on-frame strength and first-class comfort.", image: "/images/models/tank-500-hev/card.webp", href: "/models/tank-500-hev" },
  { name: "ORA", text: "Stylish, fully electric cars with personality built in.", image: "/images/models/ora-07/card.webp", href: "/models/ora-07" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/models/haval-h6-phev/hero.webp"
        eyebrow="About us"
        title={
          <>
            Great Wall Motors, <span className="text-haval-gradient">in Mardan</span>
          </>
        }
        text="A global automaker, a trusted local partner and a dealership built around you."
      />

      {/* GWM */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>GWM</Eyebrow>
            <h2 className="display mt-5 text-5xl sm:text-6xl">Innovation, sustainability &amp; quality at the core</h2>
            <p className="mt-6 text-lg leading-8 text-ink/65">
              Since its founding in 1990, Great Wall Motors has grown into one of the world&apos;s leading SUV makers. Its
              conviction is simple: every vehicle should be engineered with purpose, designed around what customers truly need,
              and built to last. Today that spirit lives in the Haval, Tank and ORA brands — spanning petrol, hybrid, plug-in
              hybrid and fully electric drivetrains.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { Icon: Bolt, t: "Innovation" },
              { Icon: Shield, t: "Quality" },
              { Icon: Key, t: "Sustainability" },
            ].map(({ Icon, t }) => (
              <div key={t} className="flex aspect-square min-w-0 flex-col justify-between rounded-2xl bg-ink p-4 text-white sm:rounded-3xl sm:p-5">
                <Icon className="h-7 w-7 text-haval" />
                <span className="text-xs font-semibold sm:text-base">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sazgar */}
      <section className="bg-white py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-20">
          <div className="flex h-48 w-full items-center justify-center rounded-3xl bg-ink px-12 lg:w-80">
            <Image src="/images/brand/sazgar.webp" alt="Sazgar" width={222} height={49} className="h-auto w-56" />
          </div>
          <div>
            <Eyebrow>Our partner — Sazgar</Eyebrow>
            <h2 className="display mt-5 text-4xl sm:text-5xl">Built and supported in Pakistan</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink/65">
              GWM vehicles are brought to Pakistan by Sazgar, a homegrown automotive company with decades of engineering
              experience. Through local assembly and a growing national network, Sazgar makes world-class SUVs and new-energy
              vehicles accessible to Pakistani drivers — backed by local service and parts support.
            </p>
          </div>
        </div>
      </section>

      {/* Dealership */}
      <section className="bg-ink py-24 text-white md:py-32">
        <div className="container-x">
          <Eyebrow light>GWM Mardan</Eyebrow>
          <h2 className="display mt-5 max-w-4xl text-5xl sm:text-7xl">One dealership. Everything your GWM needs.</h2>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { Icon: Key, t: "Sales", d: "Explore the full range, take a test drive and get honest advice on the right model, variant and financing." },
              { Icon: Wrench, t: "Service", d: "Factory-trained technicians and proper equipment for petrol, hybrid, plug-in hybrid and electric vehicles." },
              { Icon: Box, t: "Spare parts", d: "Genuine GWM parts to keep your vehicle running exactly as it was designed to." },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                <Icon className="h-8 w-8 text-haval" />
                <h3 className="display mt-8 text-4xl">{t}</h3>
                <p className="mt-3 leading-7 text-white/60">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x">
          <Eyebrow>Our brands</Eyebrow>
          <h2 className="display mt-5 text-5xl sm:text-6xl">Three brands, one standard</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {brands.map((b) => (
              <Link key={b.name} href={b.href} className="group overflow-hidden rounded-3xl bg-white ring-1 ring-line">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={b.image} alt={b.name} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-7">
                  <h3 className="text-2xl font-bold tracking-[0.3em]">{b.name}</h3>
                  <p className="mt-3 leading-7 text-ink/60">{b.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                    Explore <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <VisitUs />
    </>
  );
}
