import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ModelCard from "@/components/ModelCard";
import { ArrowRight, Bolt, Check } from "@/components/icons";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { fromPrice, getModel, models, type Swatch } from "@/lib/models";
import { JsonLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return models.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/models/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = getModel(slug);
  if (!m) return {};
  const price = fromPrice(m);
  return pageMeta({
    title: `${m.name} Price in Pakistan, Specs & Features`,
    description: `${m.name} — ${m.category} at GWM Mardan.${price ? ` Price from ${price}.` : ""} ${m.highlights.slice(0, 3).join(", ")}. Book a test drive or reserve yours in Mardan, KPK.`,
    path: `/models/${m.slug}`,
    keywords: [
      `${m.name} price in Pakistan`,
      `${m.name} price`,
      `${m.short} price in Pakistan`,
      `${m.name} specs`,
      `${m.name} features`,
      `${m.name} Mardan`,
      `${m.name} booking`,
      `${m.name} review`,
      `${m.category} Pakistan`,
      `${m.powertrain} car Pakistan`,
    ],
    image: m.hero,
  });
}

export default async function ModelPage({ params }: PageProps<"/models/[slug]">) {
  const { slug } = await params;
  const m = getModel(slug);
  if (!m) notFound();

  const others = models.filter((x) => x.slug !== m.slug).slice(0, 3);
  const exteriorShots = m.gallery.filter((g) => !/Seat|Infotainment|Sound|Driving/i.test(g.label ?? ""));
  const interiorShots = m.gallery.filter((g) => /Seat|Infotainment|Sound|Driving/i.test(g.label ?? ""));
  const gallery = interiorShots.length ? exteriorShots : m.gallery;

  const sections = [
    ["overview", "Overview"],
    ["pricing", "Variants & Pricing"],
    m.specs || m.colors ? ["specs", "Specs & Colours"] : null,
    ["gallery", "Gallery"],
    m.interior || interiorShots.length ? ["interior", "Interior"] : null,
  ].filter(Boolean) as [string, string][];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Car",
    name: m.name,
    brand: { "@type": "Brand", name: m.brand === "HAVAL" ? "Haval" : m.brand === "TANK" ? "Tank" : "ORA" },
    manufacturer: { "@type": "Organization", name: "Great Wall Motor (GWM)" },
    bodyType: m.category,
    fuelType: m.powertrain,
    description: m.intro,
    image: [m.hero, m.card].map((i) => `${site.url}${i}`),
    url: `${site.url}/models/${m.slug}`,
  };
  const offers = m.variants
    .filter((v) => v.price?.startsWith("PKR"))
    .map((v) => ({
      "@type": "Offer",
      name: v.name,
      price: v.price!.replace(/[^0-9]/g, ""),
      priceCurrency: "PKR",
      seller: { "@id": `${site.url}/#dealer` },
    }));
  if (offers.length) Object.assign(jsonLd, { offers });

  return (
    <>
      <JsonLd data={jsonLd} />
      {/* Hero */}
      <section className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink">
        <Image src={m.hero} alt={m.name} fill priority sizes="100vw" className="animate-kenburns object-cover object-[70%_center] md:object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink to-transparent" />
        <div className="container-x relative flex h-full flex-col justify-end pb-16 md:pb-20">
          <div className="animate-fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              {m.brand} · {m.category}
            </p>
            {m.badge ? (
              <Image src={m.badge} alt={m.name} width={1200} height={68} priority className="mt-5 h-auto w-full max-w-[min(90vw,620px)]" />
            ) : (
              <h1 className="display mt-4 text-7xl text-white sm:text-8xl lg:text-[10rem]">{m.short}</h1>
            )}
            {m.badge && <h1 className="sr-only">{m.name}</h1>}
            <p className="mt-5 max-w-lg text-xl text-white/80">{m.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/book-now?model=${m.slug}`} variant="light">Book your {m.short}</ButtonLink>
              <ButtonLink href={`/test-drive?model=${m.slug}`} variant="outline-light">Book a test drive</ButtonLink>
            </div>
          </div>
          <div className="mt-12 hidden grid-cols-2 gap-px md:grid overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur md:grid-cols-4">
            {m.highlights.map((h) => (
              <div key={h} className="flex items-center gap-3 bg-ink/50 px-5 py-4 text-sm text-white/85">
                <Bolt className="h-4 w-4 shrink-0 text-haval" />
                {h}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section nav */}
      <nav className="sticky top-[84px] z-30 hidden border-b border-line bg-paper/90 backdrop-blur md:block md:top-[92px]" aria-label="Page sections">
        <div className="container-x flex items-center justify-between">
          <div className="flex gap-1">
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="px-4 py-4 text-sm font-medium text-ink/60 transition hover:text-ink">
                {label}
              </a>
            ))}
          </div>
          <Link href={`/book-now?model=${m.slug}`} className="flex items-center gap-2 text-sm font-semibold hover:text-haval">
            Reserve now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </nav>

      {/* Overview */}
      <section id="overview" className="scroll-mt-40 bg-paper py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <Eyebrow>{m.category}</Eyebrow>
            <h2 className="display mt-5 text-5xl sm:text-6xl lg:text-7xl">{m.tagline}</h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-ink/65">{m.intro}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {m.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-medium">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {m.exterior && (
          <div className="container-x mt-16">
            <div className="relative aspect-[16/8] overflow-hidden rounded-3xl">
              <Image src={m.exterior} alt={`${m.name} exterior`} fill sizes="(min-width: 1400px) 1400px, 100vw" className="object-cover" />
            </div>
          </div>
        )}
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-40 bg-white py-24">
        <div className="container-x">
          <Eyebrow>Variants & pricing</Eyebrow>
          <h2 className="display mt-5 text-5xl sm:text-6xl">Choose your {m.short}</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {m.variants.map((v) => (
              <div key={v.name} className="flex flex-col rounded-3xl bg-paper p-8 ring-1 ring-line">
                <p className="text-xs uppercase tracking-[0.2em] text-ink/50">{v.price?.startsWith("PKR") ? "Ex-factory price" : "Price"}</p>
                <p className="display mt-3 text-4xl">{v.price ?? "Call for price"}</p>
                <p className="mt-4 text-lg font-semibold">{v.name}</p>
                <div className="mt-8 flex flex-wrap gap-2 pt-2">
                  <Link href={`/book-now?model=${m.slug}`} className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-haval">
                    Reserve
                  </Link>
                  <Link href={`/test-drive?model=${m.slug}`} className="rounded-full border border-ink/20 px-5 py-3 text-sm font-semibold transition hover:bg-ink hover:text-white">
                    Test drive
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink/45">Prices are ex-factory and subject to change. Contact GWM Mardan for the latest price, availability and delivery time.</p>
        </div>
      </section>

      {/* Specs & colours */}
      {(m.specs || m.colors) && (
        <section id="specs" className="scroll-mt-40 bg-ink py-24 text-white md:py-32">
          <div className="container-x grid gap-16 lg:grid-cols-2">
            {m.specs && (
              <div>
                <Eyebrow light>Specifications</Eyebrow>
                <h2 className="display mt-5 text-5xl sm:text-6xl">Key specs</h2>
                <dl className="mt-10 divide-y divide-white/10 border-y border-white/10">
                  {m.specs.map((s) => (
                    <div key={s.label} className="flex justify-between gap-6 py-4">
                      <dt className="text-white/55">{s.label}</dt>
                      <dd className="text-right font-semibold">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {m.colors && (
              <div>
                <Eyebrow light>Colours</Eyebrow>
                <h2 className="display mt-5 text-5xl sm:text-6xl">Make it yours</h2>
                <Swatches label="Exterior" items={m.colors} dark />
                {m.interiorColors && <Swatches label="Interior" items={m.interiorColors} dark />}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Gallery */}
      <section id="gallery" className="scroll-mt-40 bg-paper py-24 md:py-32">
        <div className="container-x">
          <Eyebrow>Gallery</Eyebrow>
          <h2 className="display mt-5 text-5xl sm:text-6xl">Every angle</h2>
          <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {gallery.map((g) => (
              <figure key={g.src} className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-ink">
                <Image src={g.src} alt={`${m.name} exterior`} width={g.w} height={g.h} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="h-auto w-full transition duration-700 group-hover:scale-105" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Interior */}
      {(m.interior || interiorShots.length > 0) && (
        <section id="interior" className="scroll-mt-40 bg-white py-24 md:py-32">
          <div className="container-x">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
              <div>
                <Eyebrow>Interior</Eyebrow>
                <h2 className="display mt-5 text-5xl sm:text-6xl">Travel in style</h2>
              </div>
              <p className="text-lg leading-8 text-ink/65">{m.interiorIntro}</p>
            </div>
            {m.interior && (
              <div className="relative mt-12 aspect-[16/8] overflow-hidden rounded-3xl">
                <Image src={m.interior} alt={`${m.name} interior`} fill sizes="(min-width: 1400px) 1400px, 100vw" className="object-cover" />
              </div>
            )}
            {m.interiorColors && !m.colors && <Swatches label="Interior colours" items={m.interiorColors} />}
            {interiorShots.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {interiorShots.map((g) => (
                  <figure key={g.src} className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink">
                    <Image src={g.src} alt={`${m.name} interior`} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative overflow-hidden bg-ink py-24 text-white">
        <Image src={m.card} alt="" fill sizes="100vw" className="object-cover opacity-30 blur-sm" />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="container-x relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="display text-5xl sm:text-7xl">Ready for the {m.short}?</h2>
            <p className="mt-4 max-w-md text-lg text-white/70">Book a test drive in Mardan or reserve yours online today.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={`/test-drive?model=${m.slug}`} variant="light">Book a test drive</ButtonLink>
            <ButtonLink href={`/book-now?model=${m.slug}`} variant="outline-light">Reserve now</ButtonLink>
          </div>
        </div>
      </section>

      {/* Other models */}
      <section className="bg-paper py-24">
        <div className="container-x">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 className="display text-5xl">More from GWM</h2>
            <Link href="/models" className="hidden items-center gap-2 text-sm font-semibold hover:text-haval md:flex">
              All models <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <ModelCard key={o.slug} model={o} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Swatches({ label, items, dark = false }: { label: string; items: Swatch[]; dark?: boolean }) {
  return (
    <div className="mt-10">
      <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${dark ? "text-white/50" : "text-ink/50"}`}>{label}</p>
      <div className="mt-5 flex flex-wrap gap-6">
        {items.map((c) => (
          <div key={c.name} className="flex flex-col items-center gap-3">
            <span
              className={`h-16 w-16 rounded-full shadow-inner ring-1 ring-offset-4 ${dark ? "ring-white/20 ring-offset-ink" : "ring-ink/10 ring-offset-white"}`}
              style={{ background: `radial-gradient(circle at 30% 30%, ${c.hex}cc, ${c.hex} 60%)` }}
            />
            <span className={`text-sm ${dark ? "text-white/80" : "text-ink/70"}`}>{c.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
