import type { Metadata } from "next";
import { site } from "./site";

export const baseKeywords = [
  "GWM Mardan",
  "Haval Mardan",
  "Haval dealer Mardan",
  "GWM dealership Mardan",
  "Haval showroom Mardan",
  "Haval KPK",
  "Haval Khyber Pakhtunkhwa",
  "Haval Pakistan",
  "GWM Pakistan",
  "Haval price in Pakistan",
  "Haval H6 PHEV",
  "Haval H6 HEV",
  "Haval Jolion",
  "Tank 500",
  "ORA 07",
  "hybrid SUV Pakistan",
  "plug-in hybrid Pakistan",
  "electric car Pakistan",
  "Sazgar Haval",
  "havalmdx",
];

/** Build page metadata with canonical URL, Open Graph and Twitter tags. */
export function pageMeta({
  title,
  description,
  path,
  keywords = [],
  image = "/images/models/haval-h6-hev/hero.webp",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}): Metadata {
  return {
    title,
    description,
    keywords: [...keywords, ...baseKeywords],
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      locale: "en_PK",
      type: "website",
      images: [{ url: image, width: 2400, height: 1260, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [image],
    },
  };
}

/** Local business structured data (Google rich results / Maps). */
export const dealerJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  "@id": `${site.url}/#dealer`,
  name: "GWM Mardan",
  alternateName: ["Haval Mardan", "GWM Haval Mardan"],
  url: site.url,
  logo: `${site.url}/images/brand/gwm-mardan-black.png`,
  image: `${site.url}/images/models/haval-h6-hev/hero.webp`,
  telephone: "+92-937-841451",
  email: site.email,
  priceRange: "PKR",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: "Mardan",
    addressRegion: "Khyber Pakhtunkhwa",
    addressCountry: "PK",
  },
  areaServed: ["Mardan", "Swabi", "Charsadda", "Nowshera", "Swat", "Peshawar", "Khyber Pakhtunkhwa"],
  brand: [
    { "@type": "Brand", name: "Haval" },
    { "@type": "Brand", name: "Tank" },
    { "@type": "Brand", name: "ORA" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  sameAs: Object.values(site.social),
};

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
