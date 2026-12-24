const API = "https://api.notion.com/v1";
// The first version where a database's rows live in its "data source".
const VERSION = "2025-09-03";

type Property = {
  type: string;
  status?: { options: { name: string }[] };
};
type Schema = Record<string, Property>;

/** Column names in Notion, matched without regard to capitals. The name always goes in the title column. */
const COLUMNS: Record<string, string> = {
  phone: "Phone",
  email: "Email",
  interest: "Interested in",
  preferredDate: "Tour date",
  preferredTime: "Tour time",
  message: "Message",
  form: "Form",
  page: "Page",
  source: "Came from",
};

async function notion<T>(path: string, token: string, signal: AbortSignal, body?: unknown) {
  const res = await fetch(`${API}/${path}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${token}`, "Notion-Version": VERSION, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    signal,
  });
  const data = (await res.json()) as T & { code?: string };
  return { ok: res.ok, status: res.status, data };
}

/** Accepts the database link copied from Notion, or the ID on its own. */
function databaseId(value: string): string | null {
  return value.trim().split(/[?#]/)[0].replace(/[-/]+$/, "").replace(/-/g, "").match(/[0-9a-f]{32}$/i)?.[0] ?? null;
}

const text = (content: string) => [{ type: "text", text: { content } }];

/** The value in the form its column expects, or null if that column cannot hold it. */
function propertyValue(property: Property, value: string): unknown {
  switch (property.type) {
    case "rich_text":
      return { rich_text: text(value) };
    case "phone_number":
      return { phone_number: value };
    case "email":
      return { email: value };
    case "date":
      return /^\d{4}-\d{2}-\d{2}/.test(value) ? { date: { start: value } } : null;
    case "select":
      // Notion does not allow commas in option names.
      return value.length <= 100 && !value.includes(",") ? { select: { name: value } } : null;
    case "status":
      return property.status?.options.some((option) => option.name === value) ? { status: { name: value } } : null;
    default:
      return null;
  }
}

/** Adds one enquiry as a row. Anything without a matching column is written inside the row's page, so nothing is lost. */
export async function saveToNotion(enquiry: Record<string, string>, token: string, database: string): Promise<boolean> {
  const id = databaseId(database);
  if (!id) {
    console.error("NOTION_DATABASE is not a Notion database link");
    return false;
  }
  const signal = AbortSignal.timeout(15000);

  const db = await notion<{ data_sources?: { id: string }[] }>(`databases/${id}`, token, signal);
  const sourceId = db.data.data_sources?.[0]?.id;
  if (!sourceId) {
    console.error("Notion database could not be opened", db.status, db.data.code);
    return false;
  }
  const source = await notion<{ properties?: Schema }>(`data_sources/${sourceId}`, token, signal);
  const schema = source.data.properties;
  const title = Object.keys(schema ?? {}).find((name) => schema?.[name].type === "title");
  if (!schema || !title) {
    console.error("Notion columns could not be read", source.status, source.data.code);
    return false;
  }

  const properties: Record<string, unknown> = { [title]: { title: text(enquiry.name) } };
  const place = (column: string, value: string): boolean => {
    const name = Object.keys(schema).find((key) => key.trim().toLowerCase() === column.toLowerCase());
    const placed = name && name !== title ? propertyValue(schema[name], value) : null;
    if (name && placed) properties[name] = placed;
    return Boolean(placed);
  };

  const received = new Date();
  place("Received", received.toISOString());
  place("Status", "New");
  const details = Object.entries(COLUMNS).filter(([key]) => enquiry[key]);
  const unplaced = details.filter(([key, column]) => !place(column, enquiry[key]));

  const create = (props: Record<string, unknown>, lines: typeof details) =>
    notion("pages", token, signal, {
      parent: { type: "data_source_id", data_source_id: sourceId },
      properties: props,
      children: lines.map(([key, column]) => ({
        object: "block",
        type: "paragraph",
        paragraph: { rich_text: text(`${column}: ${enquiry[key]}`.slice(0, 2000)) },
      })),
    });

  let page = await create(properties, unplaced);
  // A 400 means Notion refused a value and saved nothing, so keep the enquiry as plain text instead.
  if (page.status === 400) {
    console.error("Notion refused a column value, saving the enquiry as text", page.data.code);
    page = await create({ [title]: properties[title] }, details);
  }
  if (!page.ok) console.error("Notion did not save the enquiry", page.status, page.data.code);
  return page.ok;
}
