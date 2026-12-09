import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";

export function ButtonLink({
  href,
  children,
  variant = "dark",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light" | "outline-light" | "outline-dark" | "haval";
  className?: string;
}) {
  const styles = {
    dark: "bg-ink text-white hover:bg-haval",
    light: "bg-white text-ink hover:bg-haval hover:text-white",
    haval: "bg-haval text-white hover:bg-haval-deep",
    "outline-light": "border border-white/40 text-white hover:bg-white hover:text-ink",
    "outline-dark": "border border-ink/20 text-ink hover:bg-ink hover:text-white",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 ${styles} ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-silver" : "text-ink/50"}`}>
      <span className="h-px w-8 bg-haval" />
      {children}
    </p>
  );
}

export function PageHero({
  image,
  eyebrow,
  title,
  text,
  short = false,
}: {
  image: string;
  eyebrow: string;
  title: ReactNode;
  text?: string;
  short?: boolean;
}) {
  return (
    <section className={`relative flex items-end overflow-hidden bg-ink ${short ? "min-h-[56vh]" : "min-h-[78vh]"}`}>
      <Image src={image} alt="" fill priority sizes="100vw" className="animate-kenburns object-cover opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
      <div className="container-x relative pb-14 pt-36 md:pb-20">
        <div className="animate-fade-up">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="display mt-5 max-w-4xl text-5xl text-white sm:text-7xl lg:text-8xl">{title}</h1>
          {text && <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">{text}</p>}
        </div>
      </div>
    </section>
  );
}

export function FormShell({
  eyebrow,
  title,
  text,
  aside,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="bg-paper pb-24 pt-32 md:pt-40">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="display mt-5 text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-ink/60">{text}</p>
          {aside}
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)] ring-1 ring-line sm:p-10">{children}</div>
      </div>
    </section>
  );
}
