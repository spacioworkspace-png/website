import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 20;

/** Fields written to the enquiries sheet, with the longest value accepted for each. */
const FIELDS = {
  form: 40,
  name: 120,
  phone: 40,
  email: 160,
  interest: 80,
  preferredDate: 20,
  preferredTime: 20,
  message: 2000,
  page: 300,
  source: 300,
} as const;

function reply(saved: boolean, status: number) {
  return NextResponse.json({ saved }, { status });
}

/** Saves one enquiry. `saved: true` is returned only once the sheet confirms the row was written. */
export async function POST(request: NextRequest) {
  const sheetsUrl = process.env.GOOGLE_SHEETS_WEB_APP_URL;
  if (!sheetsUrl) {
    console.error("GOOGLE_SHEETS_WEB_APP_URL is not set, so enquiries are not being saved");
    return reply(false, 503);
  }

  const origin = request.headers.get("origin");
  if (origin && origin.replace(/^https?:\/\//, "") !== request.headers.get("host")) return reply(false, 403);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") return reply(false, 400);
    body = parsed as Record<string, unknown>;
  } catch {
    return reply(false, 400);
  }

  const row = new URLSearchParams();
  for (const [key, max] of Object.entries(FIELDS)) {
    const value = body[key];
    row.set(key, typeof value === "string" ? value.trim().slice(0, max) : "");
  }
  if (!row.get("name") || (row.get("phone") ?? "").replace(/\D/g, "").length < 7) return reply(false, 400);

  try {
    const res = await fetch(sheetsUrl, {
      method: "POST",
      body: row,
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    // Apps Script answers 200 even when it fails, so read what it says.
    const result = (await res.json()) as { success?: boolean };
    if (res.ok && result.success === true) return reply(true, 200);
    console.error("Enquiry sheet did not confirm the save", res.status);
  } catch (error) {
    console.error("Enquiry sheet could not be reached", error instanceof Error ? error.name : "unknown");
  }
  return reply(false, 502);
}
