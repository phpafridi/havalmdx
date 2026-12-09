export type EnquiryType = "test-drive" | "booking" | "contact" | "service" | "parts" | "newsletter";

export async function submitEnquiry(type: EnquiryType, data: Record<string, string>) {
  const res = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, data }),
  });
  const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again or call us.");
}
