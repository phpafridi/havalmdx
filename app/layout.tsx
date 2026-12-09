import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { site } from "@/lib/site";
import { baseKeywords, dealerJsonLd, JsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "GWM Mardan | Haval, Tank & ORA Dealer in Mardan, KPK",
    template: "%s | GWM Mardan",
  },
  description:
    "GWM Mardan — authorised Haval, Tank & ORA dealership in Mardan, Khyber Pakhtunkhwa. Haval H6 PHEV, H6 HEV, Jolion, Tank 500 & ORA prices, test drives, bookings, service and genuine parts.",
  keywords: baseKeywords,
  applicationName: "GWM Mardan",
  authors: [{ name: "GWM Mardan", url: site.url }],
  creator: "GWM Mardan",
  publisher: "GWM Mardan",
  category: "automotive",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    siteName: "GWM Mardan",
    type: "website",
    locale: "en_PK",
    url: "/",
    title: "GWM Mardan | Haval, Tank & ORA Dealer in Mardan, KPK",
    description: "Authorised Haval, Tank & ORA dealership in Mardan. Explore models, book a test drive or reserve your vehicle.",
    images: [{ url: "/images/models/haval-h6-hev/hero.webp", width: 2400, height: 1260, alt: "Haval H6 HEV at GWM Mardan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GWM Mardan | Haval, Tank & ORA Dealer in Mardan, KPK",
    description: "Authorised Haval, Tank & ORA dealership in Mardan, Khyber Pakhtunkhwa.",
    images: ["/images/models/haval-h6-hev/hero.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full" data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col">
        <JsonLd data={dealerJsonLd} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
