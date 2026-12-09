import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LeadForm, { type Section } from "@/components/LeadForm";
import { Check } from "@/components/icons";
import { FormShell } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Book Your Haval Online",
  description:
    "Book your Haval, Tank or ORA online with GWM Mardan. Choose model, variant and colour, and a sales advisor will confirm price, availability and delivery.",
  path: "/book-now",
  keywords: ["Haval booking", "Haval booking Mardan", "H6 PHEV booking", "Haval online booking Pakistan", "Haval delivery time"],
});

const sections: Section[] = [
  {
    title: "Vehicle selection",
    fields: [
      { name: "vehicle", label: "Vehicle", type: "vehicle", required: true },
      { name: "variant", label: "Variant", type: "variant", required: true, half: true },
      { name: "colour", label: "Colour", type: "color", required: true, half: true },
    ],
  },
  {
    title: "Personal details",
    fields: [
      { name: "firstName", label: "First name", type: "text", required: true, half: true },
      { name: "lastName", label: "Last name", type: "text", required: true, half: true },
      { name: "phone", label: "Phone number", type: "tel", required: true, half: true, placeholder: "03XX XXXXXXX" },
      { name: "email", label: "Email address", type: "email", required: true, half: true },
      { name: "address", label: "Address", type: "text", required: true },
      { name: "city", label: "City", type: "text", required: true, half: true },
      { name: "cnic", label: "CNIC", type: "text", required: true, half: true, placeholder: "XXXXX-XXXXXXX-X" },
      { name: "ntn", label: "NTN (optional)", type: "text", half: true },
      { name: "payment", label: "Payment method", type: "select", options: ["Cash / Bank transfer", "Bank financing / Leasing"], required: true, half: true },
      { name: "notes", label: "Anything else we should know?", type: "textarea" },
      { name: "consent", label: "I confirm these details are correct and agree to be contacted by GWM Mardan about my booking.", type: "consent", required: true },
    ],
  },
];

export default function BookNowPage() {
  return (
    <FormShell
      eyebrow="Book now"
      title={
        <>
          Book your <span className="text-haval-gradient">vehicle</span>
        </>
      }
      text="Choose your model, variant and colour and send us a booking request. A sales advisor will call you to confirm pricing, availability and next steps."
      aside={
        <ol className="mt-10 space-y-5">
          {[
            ["Send your request", "Choose your vehicle and share your details."],
            ["We call you", "A sales advisor confirms price and delivery time."],
            ["Complete your booking", "Finalise payment securely at the showroom."],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">{i + 1}</span>
              <span>
                <span className="block font-semibold">{t}</span>
                <span className="text-sm text-ink/55">{d}</span>
              </span>
            </li>
          ))}
          <li className="flex items-center gap-3 pt-2 text-sm text-ink/55">
            <Check className="h-4 w-4 text-haval" /> No payment is taken online.
          </li>
        </ol>
      }
    >
      <LeadForm
        type="booking"
        sections={sections}
        submitLabel="Submit booking request"
        successTitle="Request received"
        successText="Thank you! A GWM Mardan sales advisor will contact you shortly to confirm your booking."
      />
    </FormShell>
  );
}
