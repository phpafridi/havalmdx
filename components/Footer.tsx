import Image from "next/image";
import Link from "next/link";
import { models } from "@/lib/models";
import { site } from "@/lib/site";
import NewsletterForm from "./NewsletterForm";
import { Facebook, Instagram, Mail, Phone, Pin, Tiktok, Youtube } from "./icons";

export const socials = [
  { label: "Facebook", href: site.social.facebook, Icon: Facebook },
  { label: "Instagram", href: site.social.instagram, Icon: Instagram },
  { label: "TikTok", href: site.social.tiktok, Icon: Tiktok },
  { label: "YouTube", href: site.social.youtube, Icon: Youtube },
];

const links = [
  { label: "About Us", href: "/about" },
  { label: "All Models", href: "/models" },
  { label: "Book Now", href: "/book-now" },
  { label: "Contact", href: "/contact" },
];
const services = [
  { label: "Book a Test Drive", href: "/test-drive" },
  { label: "Book a Service", href: "/after-sales#service" },
  { label: "Request a Part", href: "/after-sales#parts" },
  { label: "Warranty", href: "/after-sales#warranty" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="container-x grid gap-8 py-14 md:grid-cols-2 md:items-center [&>*]:min-w-0">
          <div>
            <h2 className="display text-4xl md:text-5xl">Stay in the loop</h2>
            <p className="mt-3 max-w-md text-white/55">
              New arrivals, launch events and service offers from GWM Mardan — straight to your inbox.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr] [&>*:first-child]:col-span-2 lg:[&>*:first-child]:col-span-1">
        <div>
          <Image src="/images/brand/gwm-mardan-white.png" alt="GWM Mardan" width={676} height={239} className="h-12 w-auto" />
          <p className="mt-6 max-w-xs text-sm leading-6 text-white/55">{site.tagline}.</p>
          <ul className="mt-6 space-y-1 text-sm text-white/75 md:space-y-3">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-3 py-1.5 hover:text-white md:py-0">
                <Phone className="h-4 w-4 text-haval" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 py-1.5 hover:text-white md:py-0">
                <Mail className="h-4 w-4 text-haval" /> {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Pin className="mt-0.5 h-4 w-4 shrink-0 text-haval" /> {site.address}
            </li>
          </ul>
          <div className="mt-8 flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-haval hover:bg-haval hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Quick Links" items={links} />
        <FooterCol title="Services" items={services} />
        <FooterCol title="Models" items={models.map((m) => ({ label: m.short, href: `/models/${m.slug}` }))} />
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/40 md:flex-row">
          <p>© GWM Mardan. All rights reserved. Prices and specifications are subject to change without notice.</p>
          <div className="flex items-center gap-3">
            <span>Distributed in Pakistan by</span>
            <Image src="/images/brand/sazgar.webp" alt="Sazgar" width={222} height={49} className="h-6 w-auto opacity-80" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">{title}</h3>
      <ul className="mt-4 space-y-1.5 md:mt-5 md:space-y-3">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="inline-block py-1.5 text-sm text-white/75 transition hover:text-white md:py-0">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
