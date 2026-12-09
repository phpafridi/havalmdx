import { isIP } from "node:net";
import nodemailer from "nodemailer";
import { site } from "@/lib/site";

/**
 * Receives every form on the site (test drive, booking, contact, service, parts, newsletter)
 * and emails it to info@havalmdx.com (override with ENQUIRY_TO).
 *
 * Delivery, in order of preference:
 * 1. SMTP (recommended). Set in .env.local / hosting dashboard, e.g. with Gmail:
 *      SMTP_HOST=smtp.gmail.com   SMTP_PORT=465
 *      SMTP_USER=your@gmail.com   SMTP_PASS=16-character Google "App password"
 *    or with your domain mailbox once info@havalmdx.com exists (Zoho, Hostinger, Google Workspace…).
 * 2. Resend — set RESEND_API_KEY (and ENQUIRY_FROM with a verified sender).
 */

const TO = process.env.ENQUIRY_TO ?? site.email;

const TITLES: Record<string, string> = {
  "test-drive": "Test drive request",
  booking: "Vehicle booking request",
  contact: "Website enquiry",
  service: "Service booking",
  parts: "Parts request",
  newsletter: "Newsletter signup",
};

const LABELS: Record<string, string> = {
  vehicle: "Vehicle",
  model: "Model",
  variant: "Variant",
  colour: "Colour",
  firstName: "First name",
  lastName: "Last name",
  phone: "Phone",
  email: "Email",
  city: "City",
  address: "Address",
  cnic: "CNIC",
  ntn: "NTN",
  payment: "Payment method",
  date: "Preferred date",
  time: "Preferred time",
  location: "Test drive location",
  ownsVehicle: "Owns a vehicle",
  licence: "Holds valid licence",
  responsibility: "Accepts responsibility",
  consent: "Consent",
  registration: "Registration no.",
  mileage: "Mileage (km)",
  serviceType: "Service type",
  vin: "VIN / chassis no.",
  part: "Part",
  subject: "Subject",
  message: "Message",
  notes: "Notes",
};

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  if (!site.formsEnabled) {
    return Response.json({ ok: false, error: `Online requests are temporarily unavailable. Please call ${site.phone}.` }, { status: 503 });
  }
  let body: { type?: string; data?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const type = String(body.type ?? "");
  if (!TITLES[type] || !body.data || typeof body.data !== "object") {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Keep only short string fields.
  const data: Record<string, string> = {};
  for (const [k, v] of Object.entries(body.data).slice(0, 30)) {
    if (typeof v === "string" && k.length < 40 && v.trim()) data[k] = v.slice(0, 2000).trim();
  }
  if (data.company) return Response.json({ ok: true }); // honeypot filled → bot
  delete data.company;

  const email = data.email;
  if (type === "newsletter" ? !email : !data.phone && !email) {
    return Response.json({ ok: false, error: "Please provide your phone number or email." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const name = [data.firstName, data.lastName].filter(Boolean).join(" ");
  const subject = `${TITLES[type]}${name ? ` — ${name}` : ""}${data.vehicle || data.model ? ` (${data.vehicle || data.model})` : ""}`;
  const fields = Object.entries(data).map(([k, v]) => [LABELS[k] ?? k, v] as const);
  const text = `${subject}\n\n${fields.map(([k, v]) => `${k}: ${v}`).join("\n")}`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:600px">
<div style="background:#000;color:#fff;padding:20px 24px"><b style="letter-spacing:2px">GWM MARDAN</b><br><span style="color:#a7a8aa;font-size:13px">havalmdx.com</span></div>
<h2 style="margin:24px 24px 8px;color:#c8102e">${escape(TITLES[type])}</h2>
<table style="margin:0 16px 24px;border-collapse:collapse;width:calc(100% - 32px)">
${fields.map(([k, v]) => `<tr><td style="padding:8px;border-bottom:1px solid #eee;color:#666;width:40%">${escape(k)}</td><td style="padding:8px;border-bottom:1px solid #eee"><b>${escape(v).replace(/\n/g, "<br>")}</b></td></tr>`).join("")}
</table></div>`;

  try {
    await deliver({ subject, text, html, replyTo: email, data });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[enquiry] delivery failed:", err, { subject, data });
    return Response.json(
      { ok: false, error: `We couldn't send your request right now. Please call us on ${site.phone}.` },
      { status: 502 },
    );
  }
}

async function deliver(m: { subject: string; text: string; html: string; replyTo?: string; data: Record<string, string> }) {
  // 1. SMTP — defaults to the HestiaCP mailbox info@havalmdx.com; only SMTP_PASS is required.
  if (process.env.SMTP_PASS) {
    const host = process.env.SMTP_HOST || "mail.havalmdx.com";
    const user = process.env.SMTP_USER || "info@havalmdx.com";
    const port = Number(process.env.SMTP_PORT || 465);
    const transport = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass: process.env.SMTP_PASS },
      // Set SMTP_ALLOW_SELF_SIGNED=true only if the mail server's SSL certificate is not valid yet.
      tls: {
        rejectUnauthorized: process.env.SMTP_ALLOW_SELF_SIGNED !== "true",
        // SNI must be a hostname; when SMTP_HOST is the server IP, present the mail hostname instead.
        servername: isIP(host) ? "mail.havalmdx.com" : host,
      },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 20000,
    });
    await transport.sendMail({
      from: process.env.ENQUIRY_FROM ?? `GWM Mardan Website <${user}>`,
      to: TO,
      replyTo: m.replyTo,
      subject: m.subject,
      text: m.text,
      html: m.html,
    });
    return;
  }

  // 2. Resend
  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM ?? "GWM Mardan Website <onboarding@resend.dev>",
        to: TO.split(","),
        reply_to: m.replyTo || undefined,
        subject: m.subject,
        html: m.html,
        text: m.text,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return;
  }

  throw new Error(
    "Email is not configured: SMTP_PASS was not found. Create a file named exactly `.env.local` " +
      "in the project folder (next to package.json) containing SMTP_PASS=your-mailbox-password, then restart the app.",
  );
}
