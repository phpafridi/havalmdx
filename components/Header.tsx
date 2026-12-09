"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { models } from "@/lib/models";
import { nav, site } from "@/lib/site";
import { ArrowRight, ChevronDown, Close, Menu, Phone } from "./icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const pathname = usePathname();
  const lightPage = ["/test-drive", "/book-now", "/contact"].includes(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const close = () => {
    setOpen(false);
    setMega(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <div
        className={`relative mx-auto flex h-16 max-w-[88rem] items-center justify-between rounded-2xl border px-4 transition-all duration-500 md:px-6 ${
          scrolled || mega || lightPage
            ? "border-white/10 bg-ink/90 shadow-2xl shadow-black/30 backdrop-blur-xl"
            : "border-white/10 bg-ink/45 backdrop-blur-md"
        }`}
        onMouseLeave={() => setMega(false)}
      >
        <Link href="/" onClick={close} className="flex shrink-0 items-center" aria-label="GWM Mardan home">
          <Image src="/images/brand/gwm-mardan-white.png" alt="GWM Mardan" width={676} height={239} priority className="h-9 w-auto md:h-10" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) =>
            item.href === "/models" ? (
              <button
                key={item.href}
                onMouseEnter={() => setMega(true)}
                onClick={() => setMega((v) => !v)}
                className="flex items-center gap-1 rounded-full px-4 py-2 text-[13px] font-medium uppercase tracking-[0.12em] text-white/85 transition hover:bg-white/10 hover:text-white"
                aria-expanded={mega}
              >
                {item.label}
                <ChevronDown className={`h-3.5 w-3.5 transition ${mega ? "rotate-180" : ""}`} />
              </button>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setMega(false)}
                className="rounded-full px-4 py-2 text-[13px] font-medium uppercase tracking-[0.12em] text-white/85 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a href={site.phoneHref} className="hidden items-center gap-2 px-3 text-sm text-white/80 transition hover:text-white xl:flex">
            <Phone className="h-4 w-4" />
            {site.phone}
          </a>
          <Link
            href="/book-now"
            onClick={close}
            className="hidden rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink transition hover:bg-haval hover:text-white sm:inline-flex"
          >
            Book Now
          </Link>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Models mega menu */}
        <div
          className={`absolute inset-x-0 top-full hidden pt-2 transition-all duration-300 lg:block ${
            mega ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
          }`}
        >
          <div className="rounded-2xl border border-white/10 bg-ink/95 p-6 shadow-2xl backdrop-blur-xl">
            <div className="grid grid-cols-3 gap-3 xl:grid-cols-5">
              {models.map((m) => (
                <Link
                  key={m.slug}
                  href={`/models/${m.slug}`}
                  onClick={close}
                  className="group overflow-hidden rounded-xl bg-white/[0.04] transition hover:bg-white/[0.08]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={m.card} alt={m.name} fill sizes="240px" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-white/45">{m.category}</p>
                    <p className="text-sm font-semibold text-white">{m.short}</p>
                  </div>
                </Link>
              ))}
              <Link
                href="/models"
                onClick={close}
                className="flex flex-col justify-between rounded-xl border border-white/10 p-4 text-white transition hover:border-haval hover:bg-haval/10"
              >
                <span className="text-xs uppercase tracking-[0.18em] text-white/50">The full range</span>
                <span className="flex items-center gap-2 text-lg font-semibold">
                  View all models <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 top-0 -z-10 bg-ink transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-10 pt-28">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              style={{ animationDelay: `${i * 60}ms` }}
              className={`display border-b border-white/10 py-4 text-4xl text-white ${open ? "animate-fade-up" : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-6 grid grid-cols-2 gap-3">
            {models.map((m) => (
              <Link key={m.slug} href={`/models/${m.slug}`} onClick={close} className="rounded-lg bg-white/5 px-3 py-2.5 text-sm text-white/80">
                {m.short}
              </Link>
            ))}
          </div>
          <div className="mt-auto flex flex-col gap-3 pt-10">
            <Link href="/book-now" onClick={close} className="rounded-full bg-white py-3.5 text-center font-semibold text-ink">
              Book Now
            </Link>
            <a href={site.phoneHref} className="flex items-center justify-center gap-2 rounded-full border border-white/20 py-3.5 text-white">
              <Phone className="h-4 w-4" /> {site.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
