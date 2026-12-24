import { NextRequest, NextResponse } from "next/server";
import { saveToNotion } from "@/lib/notion-enquiries";

export const maxDuration = 20;

/** Fields saved for each enquiry, with the longest value accepted for each. */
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

async function saveToSheet(row: Record<string, string>, sheetsUrl: string): Promise<boolean> {
  const res = await fetch(sheetsUrl, {
    method: "POST",
    body: new URLSearchParams(row),
    redirect: "follow",
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  // Apps Script answers 200 even when it fails, so read what it says.
  const result = (await res.json()) as { success?: boolean };
  if (res.ok && result.success === true) return true;
  console.error("Enquiry sheet did not confirm the save", res.status);
  return false;
}

/** Saves one enquiry, to Notion if it is set up and otherwise to the Google Sheet. `saved: true` means it was confirmed. */
export async function POST(request: NextRequest) {
  const { NOTION_TOKEN, NOTION_DATABASE, GOOGLE_SHEETS_WEB_APP_URL } = process.env;
  const save =
    NOTION_TOKEN && NOTION_DATABASE
      ? (row: Record<string, string>) => saveToNotion(row, NOTION_TOKEN.trim(), NOTION_DATABASE)
      : GOOGLE_SHEETS_WEB_APP_URL
        ? (row: Record<string, string>) => saveToSheet(row, GOOGLE_SHEETS_WEB_APP_URL)
        : null;
  if (!save) {
    console.error("Neither Notion nor the Google Sheet is set up, so enquiries are not being saved");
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

  const row: Record<string, string> = {};
  for (const [key, max] of Object.entries(FIELDS)) {
    const value = body[key];
    row[key] = typeof value === "string" ? value.trim().slice(0, max) : "";
  }
  if (!row.name || row.phone.replace(/\D/g, "").length < 7) return reply(false, 400);

  try {
    if (await save(row)) return reply(true, 200);
  } catch (error) {
    console.error("Enquiry could not be saved", error instanceof Error ? error.name : "unknown");
  }
  return reply(false, 502);
}
