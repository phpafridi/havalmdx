import { site } from "@/lib/site";
import { Clock, Mail, Phone, Pin } from "./icons";
import { ButtonLink, Eyebrow } from "./ui";

export default function VisitUs() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <Eyebrow>Visit the showroom</Eyebrow>
          <h2 className="display mt-5 text-5xl sm:text-6xl">Come and see us in Mardan</h2>
          <ul className="mt-10 space-y-6">
            <Row Icon={Pin} label="Address">{site.address}</Row>
            <Row Icon={Phone} label="Call">
              <a href={site.phoneHref} className="hover:text-haval">{site.phone}</a>
            </Row>
            <Row Icon={Mail} label="Email">
              <a href={`mailto:${site.email}`} className="hover:text-haval">{site.email}</a>
            </Row>
            <Row Icon={Clock} label="Opening hours">
              {site.hours.map((h) => (
                <span key={h.days} className="block">
                  {h.days}: <span className="text-ink/60">{h.time}</span>
                </span>
              ))}
            </Row>
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/test-drive">Book a Test Drive</ButtonLink>
            <ButtonLink href="/contact" variant="outline-dark">Contact us</ButtonLink>
          </div>
        </div>
        <div className="relative min-h-[420px] overflow-hidden rounded-3xl bg-paper ring-1 ring-line">
          <iframe
            title="GWM Mardan location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
            className="absolute inset-0 h-full w-full grayscale-[60%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function Row({ Icon, label, children }: { Icon: typeof Pin; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/45">{label}</p>
        <div className="mt-1 text-lg">{children}</div>
      </div>
    </li>
  );
}
