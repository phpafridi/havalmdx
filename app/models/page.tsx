import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import ModelsGrid from "@/components/ModelsGrid";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Haval, Tank & ORA Models — Prices in Pakistan",
  description:
    "See every Haval, Tank and ORA model at GWM Mardan: H6 PHEV, H6 HEV, H6, H6 GT, Jolion, ORA 07, ORA 5 EV and Tank 500. Petrol, hybrid, plug-in hybrid and electric SUVs with prices in Pakistan.",
  path: "/models",
  keywords: ["Haval models", "Haval cars price in Pakistan", "Haval SUV price", "Tank 500 price in Pakistan", "ORA EV Pakistan", "new SUV Mardan"],
  image: "/images/models/haval-h6-gt/hero.webp",
});

export default function ModelsPage() {
  return (
    <>
      <PageHero
        image="/images/models/haval-h6-gt/hero.webp"
        eyebrow="We've got you covered"
        title={
          <>
            Discover the <span className="text-haval-gradient">GWM fleet</span>
          </>
        }
        text="Petrol, hybrid, plug-in hybrid and fully electric — find the Haval, Tank or ORA that fits your life."
        short
      />
      <section className="bg-paper py-16 md:py-24">
        <div className="container-x">
          <ModelsGrid />
        </div>
      </section>
    </>
  );
}
