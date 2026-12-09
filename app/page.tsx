export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-1 items-center justify-center overflow-hidden bg-[#07090c] font-sans text-zinc-100">
      {/* Background glow + grid */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-20%] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(196,30,58,0.28),transparent_65%)] blur-2xl" />
        <div className="absolute bottom-[-30%] right-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(120,140,170,0.15),transparent_70%)] blur-2xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <main className="relative z-10 flex w-full max-w-3xl flex-col items-center px-6 py-20 text-center">
        {/* Wordmark */}
        <div className="mb-14 flex flex-col items-center gap-3">
          <span className="text-4xl font-black tracking-[0.45em] text-white sm:text-5xl">
            HAVAL
          </span>
          <span className="h-px w-24 bg-gradient-to-r from-transparent via-[#c41e3a] to-transparent" />
        </div>

        {/* Animated gear */}
        <div className="relative mb-10 flex h-28 w-28 items-center justify-center">
          <div className="absolute inset-0 animate-ping rounded-full bg-[#c41e3a]/10 [animation-duration:2.5s]" />
          <div className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur" />
          <svg
            className="relative h-14 w-14 animate-spin text-[#e0324f] [animation-duration:6s]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
          </svg>
        </div>

        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#e0324f]" />
          Scheduled Maintenance
        </span>

        <h1 className="mb-5 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
          We&apos;re tuning
          <br />
          <span className="bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
            things up.
          </span>
        </h1>

        <p className="mb-12 max-w-lg text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
          Our website is getting an upgrade to bring you a smoother, faster
          experience. We&apos;ll be back on the road shortly. Thank you for your
          patience.
        </p>

        {/* Progress bar */}
        <div className="mb-14 w-full max-w-sm">
          <div className="mb-2 flex justify-between text-xs uppercase tracking-widest text-zinc-500">
            <span>Progress</span>
            <span>Almost there</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full w-3/4 animate-pulse rounded-full bg-gradient-to-r from-[#8f1328] via-[#c41e3a] to-[#ff4d6a]" />
          </div>
        </div>

        {/* Contact cards
        <div className="grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href="tel:+920000000000"
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left transition-all hover:border-[#c41e3a]/50 hover:bg-white/[0.06]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c41e3a]/15 text-[#ff4d6a]">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.28 6.72 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.37c0-.52-.35-.97-.85-1.09l-4.42-1.1c-.44-.11-.9.05-1.17.41l-.97 1.29a1.13 1.13 0 0 1-1.21.38 12.04 12.04 0 0 1-7.14-7.14 1.13 1.13 0 0 1 .38-1.21l1.29-.97c.36-.27.52-.73.41-1.17l-1.1-4.42A1.13 1.13 0 0 0 6.87 2.25H5.5A2.25 2.25 0 0 0 3.25 4.5v2.25Z" />
              </svg>
            </span>
            <span>
              <span className="block text-xs uppercase tracking-widest text-zinc-500">Call us</span>
              <span className="block font-medium text-white">+92 000 000 0000</span>
            </span>
          </a>
          <a
            href="mailto:info@example.com"
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left transition-all hover:border-[#c41e3a]/50 hover:bg-white/[0.06]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c41e3a]/15 text-[#ff4d6a]">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0-8.97 5.98a1.5 1.5 0 0 1-1.56 0L2.25 6.75" />
              </svg>
            </span>
            <span>
              <span className="block text-xs uppercase tracking-widest text-zinc-500">Email us</span>
              <span className="block font-medium text-white">info@example.com</span>
            </span>
          </a>
        </div> */}

        <footer className="mt-16 text-xs tracking-wide text-zinc-600">
          © HAVAL. All rights reserved.
        </footer>
      </main>
    </div>
  );
}
