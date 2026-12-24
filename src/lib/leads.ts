export type Enquiry = {
  form: "Contact" | "Tour";
  name: string;
  phone: string;
  email?: string;
  interest?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
};

type LastEnquiry = { saved: Promise<boolean>; whatsappUrl: string };

/** Kept in memory so the thank-you page can say what really happened. */
let last: LastEnquiry | null = null;

export function getLastEnquiry(): LastEnquiry | null {
  return last;
}

/**
 * Sends the enquiry to be saved and opens WhatsApp in the same click.
 * The save starts first and is not tied to the page, so it finishes even if the
 * visitor never presses send or their phone switches to WhatsApp.
 */
export function submitEnquiry(enquiry: Enquiry, whatsappUrl: string): Promise<boolean> {
  const saved = fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...enquiry, page: window.location.pathname }),
    keepalive: true,
  })
    .then(async (res) => res.ok && ((await res.json()) as { saved?: boolean }).saved === true)
    .catch(() => false);

  last = { saved, whatsappUrl };
  window.open(whatsappUrl, "_blank");
  return saved;
}
