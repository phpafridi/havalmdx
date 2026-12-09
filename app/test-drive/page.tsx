import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LeadForm, { type Section } from "@/components/LeadForm";
import { Check } from "@/components/icons";
import { FormShell } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Book a Test Drive in Mardan",
  description:
    "Book a free test drive of the Haval H6 PHEV, H6 HEV, Jolion, Tank 500 or ORA at GWM Mardan — at our showroom or at your home or office.",
  path: "/test-drive",
  keywords: ["Haval test drive", "Haval test drive Mardan", "H6 PHEV test drive", "Tank 500 test drive", "car test drive KPK"],
});

const sections: Section[] = [
  { title: "Select a vehicle", fields: [{ name: "vehicle", label: "Vehicle", type: "vehicle", required: true }] },
  {
    title: "Your details",
    fields: [
      { name: "firstName", label: "First name", type: "text", required: true, half: true },
      { name: "lastName", label: "Last name", type: "text", required: true, half: true },
      { name: "phone", label: "Phone number", type: "tel", required: true, half: true, placeholder: "03XX XXXXXXX" },
      { name: "email", label: "Email address", type: "email", half: true },
      { name: "city", label: "City", type: "text", half: true },
    ],
  },
  {
    title: "Your preferences",
    fields: [
      { name: "date", label: "Preferred date", type: "date", required: true, half: true },
      { name: "time", label: "Preferred time", type: "time", required: true, half: true },
      { name: "location", label: "Where would you like to drive?", type: "radio", options: ["At the showroom", "Home / office visit"], required: true },
      { name: "ownsVehicle", label: "Do you currently own a vehicle?", type: "radio", options: ["Yes", "No"] },
      { name: "licence", label: "I hold a valid driving licence and agree to the test drive terms and conditions.", type: "consent", required: true },
      { name: "responsibility", label: "I take responsibility for any damage to the vehicle during the test drive.", type: "consent", required: true },
    ],
  },
];

export default function TestDrivePage() {
  return (
    <FormShell
      eyebrow="Test drive"
      title={
        <>
          Book a <span className="text-haval-gradient">test drive</span>
        </>
      }
      text="Experience the thrill of driving a GWM. Pick a model and a time that suits you — we'll confirm by phone."
      aside={
        <ul className="mt-10 space-y-3 text-ink/70">
          {["Takes less than 2 minutes", "Showroom or home visit", "Free, no obligation"].map((t) => (
            <li key={t} className="flex items-center gap-3">
              <Check className="h-5 w-5 text-haval" /> {t}
            </li>
          ))}
        </ul>
      }
    >
      <LeadForm
        type="test-drive"
        sections={sections}
        submitLabel="Book test drive"
        successTitle="You're booked in"
        successText="Thanks! Our team will call you shortly to confirm your test drive time."
      />
    </FormShell>
  );
}
