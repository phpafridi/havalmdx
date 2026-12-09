"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Bolt, Check } from "./icons";

/** Full pure-EV range of the H6 PHEV (km) and demo charge duration (ms, 0 → 100 %). */
const EV_RANGE = 100;
const DEMO_MS = 12000;

/** Approximate one-way road distances from Mardan. */
const trips = [
  { name: "Around Mardan city", km: 20 },
  { name: "Mardan → Peshawar", km: 60 },
  { name: "Mardan → Swat", km: 105 },
  { name: "Mardan → Islamabad", km: 150 },
];

// SVG stage geometry (viewBox 1000 × 420)
const CAR = { x: 40, y: 150, w: 620, h: Math.round((620 * 234) / 662) };
const PORT = { x: CAR.x + CAR.w * 0.7956, y: CAR.y + CAR.h * 0.363 };
const CABLE = `M890 262 C 890 410, ${PORT.x + 120} 400, ${PORT.x} ${PORT.y}`;

export default function ChargeSimulator() {
  const [pct, setPct] = useState(12);
  const [running, setRunning] = useState(false);
  const last = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    const tick = (t: number) => {
      const dt = last.current === null ? 0 : t - last.current;
      last.current = t;
      setPct((p) => {
        const n = Math.min(100, p + (dt / DEMO_MS) * 100);
        if (n >= 100) setRunning(false);
        return n;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      last.current = null;
    };
  }, [running]);

  const range = Math.round((pct / 100) * EV_RANGE);
  const full = pct >= 100;
  const status = full ? "Fully charged" : running ? "Charging" : "Plugged in";
  const mode = range >= 15 ? "Full EV ready" : "Intelligent Hybrid";

  const start = () => {
    if (full) setPct(0);
    setRunning((r) => !r || full);
  };

  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-haval/15 blur-[140px]" />
      <div className="container-x relative">
        {/* Heading */}
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-silver">
              <span className="h-px w-8 bg-haval" />
              Haval H6 PHEV · Charging simulator
            </p>
            <h2 className="display mt-5 text-5xl sm:text-6xl lg:text-7xl">
              Plug it in.
              <br />
              <span className="text-haval">Watch it charge.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-white/60 md:justify-self-end md:text-lg">
            Press start to watch it charge on its own, or drag the slider — from first plug-in to a full {EV_RANGE} km of
            pure-electric driving.
          </p>
        </div>

        {/* Stage */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent md:mt-14">
          <div className="relative px-2 pb-2 pt-16 sm:px-6 md:pt-20">
            <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-3 md:left-6 md:right-6 md:top-6">
              <span className="flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs font-semibold ring-1 ring-white/10 sm:text-sm">
                <Bolt className="h-4 w-4 text-haval" /> Haval H6 PHEV
              </span>
              <span className="flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] ring-1 ring-white/10">
                <span className={`h-2 w-2 rounded-full ${full ? "bg-emerald-400" : running ? "animate-pulse bg-haval" : "bg-silver"}`} />
                {status}
              </span>
            </div>

            <svg viewBox="35 130 905 262" className="w-full" role="img" aria-label={`Haval H6 PHEV charging, battery ${Math.round(pct)} percent`}>
              <defs>
                <radialGradient id="floor" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#c8102e" stopOpacity={0.15 + (pct / 100) * 0.35} />
                  <stop offset="100%" stopColor="#c8102e" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="wall" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#2a2a2d" />
                  <stop offset="100%" stopColor="#131315" />
                </linearGradient>
              </defs>

              {/* floor */}
              <ellipse cx={CAR.x + CAR.w / 2} cy={CAR.y + CAR.h - 6} rx={CAR.w * 0.55} ry="34" fill="url(#floor)" />
              <ellipse cx={CAR.x + CAR.w / 2} cy={CAR.y + CAR.h - 8} rx={CAR.w * 0.42} ry="10" fill="black" opacity="0.6" />

              {/* car */}
              <image href="/images/sim/h6-phev-side.webp" x={CAR.x} y={CAR.y} width={CAR.w} height={CAR.h} />

              {/* cable */}
              <path d={CABLE} fill="none" stroke="#3a3a3e" strokeWidth="9" strokeLinecap="round" />
              <path d={CABLE} fill="none" stroke="#1d1d20" strokeWidth="5" strokeLinecap="round" />
              {running && (
                <path d={CABLE} fill="none" stroke="#ff3b57" strokeWidth="4" strokeLinecap="round" strokeDasharray="3 22" className="[animation:dash_0.8s_linear_infinite]" />
              )}

              {/* charge port glow */}
              <circle cx={PORT.x} cy={PORT.y} r="16" fill="#c8102e" opacity={running ? 0.35 : 0.15} className={running ? "animate-ping [transform-box:fill-box] [transform-origin:center]" : ""} />
              <circle cx={PORT.x} cy={PORT.y} r="7" fill={full ? "#34d399" : "#c8102e"} />

              {/* wallbox */}
              <rect x="855" y="140" width="70" height="122" rx="14" fill="url(#wall)" stroke="#3a3a3e" />
              <circle cx="890" cy="180" r="15" fill="none" stroke={running ? "#c8102e" : "#a7a8aa"} strokeWidth="2.5" />
              <path d="M892 170 l-7 12 h7 l-2 9 8-13 h-7 z" fill={running ? "#c8102e" : "#a7a8aa"} />
              <rect x="868" y="214" width="44" height="5" rx="2.5" fill="#2e2e31" />
              <rect x="868" y="214" width={44 * (pct / 100)} height="5" rx="2.5" fill={full ? "#34d399" : "#c8102e"} />
              <rect x="882" y="262" width="16" height="70" fill="#1d1d20" />
            </svg>
          </div>

          {/* Readout */}
          <div className="grid gap-6 border-t border-white/10 bg-white/[0.02] p-5 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
            <div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">Battery</p>
                  <p className="display mt-2 text-7xl tabular-nums sm:text-8xl">
                    {Math.round(pct)}
                    <span className="text-3xl text-haval sm:text-4xl">%</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">EV range</p>
                  <p className="display mt-2 text-5xl tabular-nums sm:text-6xl">
                    {range}
                    <span className="ml-1 text-2xl text-haval">km</span>
                  </p>
                </div>
              </div>

              {/* segmented battery */}
              <div className="mt-6 flex gap-1" aria-hidden>
                {Array.from({ length: 20 }, (_, i) => (
                  <span
                    key={i}
                    className={`h-3 flex-1 rounded-sm transition-colors duration-300 ${
                      pct >= (i + 1) * 5 ? (full ? "bg-emerald-400" : "bg-haval") : pct > i * 5 ? "bg-haval/50" : "bg-white/10"
                    }`}
                  />
                ))}
              </div>

              <label className="mt-6 block">
                <span className="sr-only">Battery level</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={Math.round(pct)}
                  onChange={(e) => {
                    setRunning(false);
                    setPct(Number(e.target.value));
                  }}
                  className="w-full cursor-pointer accent-haval"
                />
              </label>

              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={start} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-haval hover:text-white">
                  <Bolt className="h-4 w-4" />
                  {full ? "Charge again" : running ? "Pause" : "Start charging"}
                </button>
                <button
                  onClick={() => {
                    setRunning(false);
                    setPct(0);
                  }}
                  className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-ink"
                >
                  Reset
                </button>
                <span className="flex items-center rounded-full bg-white/[0.06] px-4 py-3 text-sm text-white/80">Mode: {mode}</span>
              </div>
            </div>

            {/* Trips */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">How far on electric alone?</p>
              <ul className="mt-4 space-y-2.5">
                {trips.map((t) => {
                  const ok = range >= t.km;
                  return (
                    <li key={t.name} className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 ring-1 transition ${ok ? "bg-haval/10 ring-haval/40" : "bg-white/[0.03] ring-white/10"}`}>
                      <span className="flex min-w-0 items-center gap-3">
                        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${ok ? "bg-haval text-white" : "bg-white/10 text-white/40"}`}>
                          {ok ? <Check className="h-4 w-4" /> : <Bolt className="h-3.5 w-3.5" />}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm sm:text-base">{t.name}</span>
                          <span className="block text-xs text-white/50 sm:hidden">
                            ~{t.km} km · <span className={ok ? "font-semibold text-white" : ""}>{ok ? "Electric only" : "Hybrid assist"}</span>
                          </span>
                        </span>
                      </span>
                      <span className="hidden shrink-0 text-right text-sm sm:block">
                        <span className="text-white/50">~{t.km} km · </span>
                        <span className={ok ? "font-semibold text-white" : "text-white/60"}>{ok ? "Electric only" : "Hybrid assist"}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-xs leading-5 text-white/40">
                For illustration only. Distances are approximate; real-world range depends on driving style, load, weather and
                charger. With the petrol engine, combined range is up to 1000 km.
              </p>
              <Link href="/models/haval-h6-phev" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-haval">
                Explore the H6 PHEV <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
