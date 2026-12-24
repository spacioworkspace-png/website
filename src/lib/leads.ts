export type Enquiry = {
  form: "Contact" | "Tour" | "Plan" | "Ad page" | "Finder";
  name: string;
  phone: string;
  email?: string;
  interest?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
};

type LastEnquiry = { saved: Promise<boolean>; whatsappUrl: string; when?: string };

const SOURCE_KEY = "spacio_source";

/** Kept in memory so the thank-you page can say what really happened. */
let last: LastEnquiry | null = null;

export function getLastEnquiry(): LastEnquiry | null {
  return last;
}

/** Remembers how this visit began (ad, campaign or referring site) so it can be saved with an enquiry. */
export function rememberSource() {
  try {
    if (sessionStorage.getItem(SOURCE_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const parts = ["utm_source", "utm_medium", "utm_campaign"].flatMap((key) => params.get(key) ?? []);
    if (params.has("gclid")) parts.unshift("Google Ads");
    if (params.has("fbclid")) parts.unshift("Facebook or Instagram");
    const referrer = document.referrer ? new URL(document.referrer).host : "";
    if (!parts.length && referrer && referrer !== window.location.host) parts.push(referrer);
    sessionStorage.setItem(SOURCE_KEY, `${parts.join(" / ") || "Direct"}, landed on ${window.location.pathname}`);
  } catch {
    // Storage can be blocked. The enquiry is still saved, without its source.
  }
}

function source(): string {
  try {
    return sessionStorage.getItem(SOURCE_KEY) ?? "";
  } catch {
    return "";
  }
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
    body: JSON.stringify({ ...enquiry, page: window.location.pathname, source: source() }),
    keepalive: true,
  })
    .then(async (res) => res.ok && ((await res.json()) as { saved?: boolean }).saved === true)
    .catch(() => false);

  const when = enquiry.preferredDate
    ? `${new Date(`${enquiry.preferredDate}T00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}, ${enquiry.preferredTime}`
    : undefined;
  last = { saved, whatsappUrl, when };
  window.open(whatsappUrl, "_blank");
  return saved;
}
