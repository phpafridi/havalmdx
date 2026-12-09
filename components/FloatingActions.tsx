"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { ArrowUp, Phone } from "./icons";

export default function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 md:bottom-5 md:right-5">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`hidden h-12 w-12 items-center justify-center rounded-full bg-ink md:flex text-white shadow-xl ring-1 ring-white/10 transition-all duration-300 hover:bg-ink-2 ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
      <a
        href={site.phoneHref}
        aria-label={`Call ${site.phone}`}
        className="group flex h-12 items-center gap-0 overflow-hidden rounded-full bg-haval px-[14px] md:h-14 md:px-[18px] text-white shadow-xl shadow-haval/30 transition-all duration-300 hover:gap-3 hover:bg-haval-deep"
      >
        <Phone className="h-5 w-5 shrink-0" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-40">
          {site.phone}
        </span>
      </a>
    </div>
  );
}
