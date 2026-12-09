import Image from "next/image";
import Link from "next/link";
import { fromPrice, type CarModel } from "@/lib/models";
import { ArrowRight } from "./icons";

export default function ModelCard({ model, priority = false }: { model: CarModel; priority?: boolean }) {
  const price = fromPrice(model);
  return (
    <Link
      href={`/models/${model.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-ink text-white ring-1 ring-black/5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={model.card}
          alt={model.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-[1.2s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em] text-white/90 backdrop-blur">
          {model.powertrain}
        </span>
        <span className="absolute right-4 top-4 text-xs font-bold tracking-[0.3em] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">{model.brand}</span>
      </div>
      <div className="relative -mt-16 flex flex-1 flex-col p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-silver">{model.category}</p>
        <h3 className="display mt-2 text-4xl">{model.short}</h3>
        <p className="mt-2 text-sm text-white/60">{model.tagline}</p>
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-sm">
            {price ? (
              <>
                <span className="text-white/50">From </span>
                <span className="font-semibold">{price}</span>
              </>
            ) : (
              <span className="text-white/50">Call for latest price</span>
            )}
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition group-hover:border-haval group-hover:bg-haval">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
