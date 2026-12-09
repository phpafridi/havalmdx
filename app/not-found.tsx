import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ink pt-24 text-white">
      <div className="container-x">
        <p className="text-sm uppercase tracking-[0.3em] text-white/50">Error 404</p>
        <h1 className="display mt-4 text-7xl sm:text-9xl">Wrong turn.</h1>
        <p className="mt-6 max-w-md text-lg text-white/60">The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on the road.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="light">Back to home</ButtonLink>
          <ButtonLink href="/models" variant="outline-light">View models</ButtonLink>
        </div>
      </div>
    </section>
  );
}
