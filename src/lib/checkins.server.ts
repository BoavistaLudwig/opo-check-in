import { getSql } from "@/lib/db";
import { CHECKINS_UPDATED_AT, HISTORY, IN_TOWN, type Board, type CheckIn } from "@/data/checkins";
import { SHAPES, snapshotFor, type Shape } from "@/data/analytics";
import { eventsThisWindow } from "@/data/events";
import { eventsForBoard } from "@/lib/ingest.server";

const ROLES = new Set(["Founder", "Investor", "Employee", "Operator"]);
const STATUS_URL = /^https:\/\/(?:x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

const PROMPT = `Find real public posts on X from the last 7 days about people in the startup world visiting Porto, Portugal (airport code OPO). Not Porto Alegre. Not football scores. Not wine reviews.

Return ONLY JSON, no markdown:
{"posts":[...]}

Each item:
{"name":"","handle":"@name","role":"Founder|Investor|Employee|Operator","org":"","when":"12 Nov 2026","date":"2026-11-12","quote":"short exact excerpt","url":"https://x.com/handle/status/123","shape":"Advocate|Founder|Engineer|Investor","cluster":""}

Rules:
- Every url must be a real status URL from x_search. If you did not retrieve the post, omit it. Never invent a person, a quote, or a url.
- Include founders, entrepreneurs, employees, investors, and operators. Skip tourists, athletes, and politicians unless they are clearly in the startup world.
- Skip posts that recommend, promote or joke without saying the author is in, arriving in or leaving Porto.
- date is the day the post was published, YYYY-MM-DD.
- No cap. Return every real post you found.
- quote is their words, trimmed, not a new claim.
- shape is the best fit: Advocate (developer advocate, DevRel), Founder, Engineer, or Investor. Infer from the post and profile if needed.
- cluster is an optional tech or domain tag if clear (e.g. Java, Redis, Energy). Leave empty otherwise.
- If nothing qualifies, return {"posts":[]}.`;

type Row = {
  url: string;
  name: string;
  handle: string;
  role: string;
  org: string;
  when_label: string;
  quote: string;
  lane: string;
  shape: string | null;
  cluster: string | null;
};

export async function loadBoard(): Promise<Board> {
  try {
    const sql = await getSql();
    const existing = await sql<{ n: number }>`select count(*)::int as n from checkins`;
    if ((existing[0]?.n ?? 0) === 0) await seed(sql);
    await upsertHistory(sql);
    await ageTown(sql);
    await backfillSnapshots(sql);
    await purgeExcluded(sql);
    const rows = await sql<Row>`select url, name, handle, role, org, when_label, quote, lane, shape, cluster from checkins order by posted_on desc nulls last, updated_at desc`;
    const meta = await sql<{ checkins_updated_at: string }>`select checkins_updated_at::text as checkins_updated_at from checkin_meta where id = 1`;
    const events = await eventsForBoard();
    return {
      now: rows.filter((row) => row.lane === "now").map(toCheckIn),
      past: rows.filter((row) => row.lane === "past").map(toCheckIn),
      events,
      checkinsUpdatedAt: meta[0]?.checkins_updated_at ?? CHECKINS_UPDATED_AT,
    };
  } catch {
    return {
      now: IN_TOWN,
      past: HISTORY,
      events: eventsThisWindow(),
      checkinsUpdatedAt: CHECKINS_UPDATED_AT,
    };
  }
}

async function purgeExcluded(sql: Awaited<ReturnType<typeof getSql>>) {
  await sql`
    delete from checkins where
      name ilike '%pedro%' and quote ilike '%visit porto%'
      or name ilike '%agbede%'
      or name ilike '%palombo%'
      or name ilike '%dan vega%'
      or name ilike '%ivar grimstad%'
      or quote ilike '%visit porto, they said%'
      or quote ilike '%nigerian restaurant%'
      or quote ilike '%armazém do peixe%'
      or quote ilike '%jakartaee%'
  `;
}

export async function refreshCheckins(): Promise<{ ok: boolean; now: number; past: number; error?: string }> {
  const found = await findCheckinsFromX();
  if (!found.ok) return { ok: false, now: 0, past: 0, error: found.error };
  const sql = await getSql();
  const existing = await sql<{ n: number }>`select count(*)::int as n from checkins`;
  if ((existing[0]?.n ?? 0) === 0) await seed(sql);
  for (const item of found.posts) {
    const snap = resolveSnapshot(item);
    await sql`
      insert into checkins (url, name, handle, role, org, when_label, quote, lane, posted_on, shape, cluster)
      values (${item.url}, ${item.name}, ${item.handle}, ${item.role}, ${item.org}, ${item.when}, ${item.quote}, ${item.postedOn >= townCutoff() ? "now" : "past"}, ${item.postedOn}::date, ${snap.shape}, ${snap.cluster || null})
      on conflict (url) do update set
        name = excluded.name,
        handle = excluded.handle,
        role = excluded.role,
        org = excluded.org,
        when_label = excluded.when_label,
        quote = excluded.quote,
        posted_on = excluded.posted_on,
        lane = excluded.lane,
        shape = coalesce(checkins.shape, excluded.shape),
        cluster = coalesce(checkins.cluster, excluded.cluster)
    `;
  }
  await ageTown(sql);
  await backfillSnapshots(sql);
  const counts = await sql<{ now: number; past: number }>`
    select count(*) filter (where lane = 'now')::int as now, count(*) filter (where lane = 'past')::int as past from checkins
  `;
  await sql`update checkin_meta set checkins_updated_at = now(), note = 'grok' where id = 1`;
  return { ok: true, now: counts[0]?.now ?? 0, past: counts[0]?.past ?? 0 };
}

async function ageTown(sql: Awaited<ReturnType<typeof getSql>>) {
  const undated = await sql<{ url: string; when_label: string }>`select url, when_label from checkins where posted_on is null`;
  for (const row of undated) {
    const postedOn = parsePostedOn(row.when_label);
    if (postedOn) await sql`update checkins set posted_on = ${postedOn}::date where url = ${row.url}`;
  }
  const cutoff = townCutoff();
  await sql`
    update checkins
    set lane = case when posted_on >= ${cutoff}::date then 'now' else 'past' end
    where posted_on is not null
  `;
}

async function findCheckinsFromX(): Promise<{ ok: true; posts: Found[] } | { ok: false; error: string }> {
  const apiKey = process.env.XAI_API_KEY?.trim();
  if (!apiKey) return { ok: false, error: "AI is not available" };
  const from = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const res = await fetch("https://api.x.ai/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "grok-4.7",
      input: [{ role: "user", content: PROMPT }],
      tools: [{ type: "x_search", from_date: from }],
      max_output_tokens: 8000,
    }),
  });
  if (!res.ok) return { ok: false, error: `xAI API error ${res.status}` };
  const body = (await res.json()) as unknown;
  const text = collectText(body);
  const posts = parsePosts(text);
  if (!posts) return { ok: false, error: "unreadable result" };
  return { ok: true, posts };
}

function collectText(body: unknown): string {
  const chunks: string[] = [];
  const walk = (value: unknown) => {
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value)) {
      value.forEach(walk);
      return;
    }
    const record = value as Record<string, unknown>;
    if (typeof record.text === "string" && record.type === "output_text") chunks.push(record.text);
    for (const child of Object.values(record)) walk(child);
  };
  walk(body);
  return chunks.join("\n");
}

type Found = CheckIn & { postedOn: string };

function parsePosts(text: string): Found[] | null {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const json = JSON.parse(text.slice(start, end + 1)) as { posts?: unknown; now?: unknown; past?: unknown };
    const raw = Array.isArray(json.posts) ? json.posts : [...cleanRaw(json.now), ...cleanRaw(json.past)];
    return cleanList(raw);
  } catch {
    return null;
  }
}

function cleanRaw(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function cleanList(value: unknown[]): Found[] {
  const seen = new Set<string>();
  const items: Found[] = [];
  for (const entry of value) {
    const item = cleanItem(entry);
    if (!item || seen.has(item.url)) continue;
    seen.add(item.url);
    items.push(item);
  }
  return items;
}

function cleanItem(value: unknown): Found | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const url = typeof raw.url === "string" ? raw.url.trim() : "";
  const name = clip(raw.name, 80);
  const handle = clip(raw.handle, 40);
  const org = clip(raw.org, 80);
  const when = clip(raw.when, 40);
  const quote = clip(raw.quote, 280);
  const postedOn = parsePostedOn(typeof raw.date === "string" ? raw.date : when);
  let role = typeof raw.role === "string" ? raw.role.trim() : "";
  if (role === "Entrepreneur") role = "Founder";
  if (!STATUS_URL.test(url) || !name || !handle.startsWith("@") || !ROLES.has(role) || !org || !when || !quote || !postedOn) {
    return null;
  }
  const shapeRaw = typeof raw.shape === "string" ? raw.shape.trim() : "";
  const shape = (SHAPES as string[]).includes(shapeRaw) ? (shapeRaw as Shape) : undefined;
  const cluster = clip(raw.cluster, 40) || undefined;
  return { name, handle, role: role as CheckIn["role"], org, when, quote, url, postedOn, shape, cluster };
}

function clip(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

async function upsertHistory(sql: Awaited<ReturnType<typeof getSql>>) {
  for (const item of HISTORY) await insertSeed(sql, item, "past");
  await sql`update checkin_meta set checkins_updated_at = ${CHECKINS_UPDATED_AT}::timestamptz where id = 1`;
}

async function seed(sql: Awaited<ReturnType<typeof getSql>>) {
  for (const item of IN_TOWN) await insertSeed(sql, item, "now");
  for (const item of HISTORY) await insertSeed(sql, item, "past");
  await sql`update checkin_meta set checkins_updated_at = ${CHECKINS_UPDATED_AT}::timestamptz, note = 'seed' where id = 1`;
}

async function insertSeed(sql: Awaited<ReturnType<typeof getSql>>, item: CheckIn, lane: "now" | "past") {
  const postedOn = parsePostedOn(item.when);
  const snap = resolveSnapshot(item);
  await sql`
    insert into checkins (url, name, handle, role, org, when_label, quote, lane, posted_on, shape, cluster)
    values (${item.url}, ${item.name}, ${item.handle}, ${item.role}, ${item.org}, ${item.when}, ${item.quote}, ${lane}, ${postedOn}::date, ${snap.shape}, ${snap.cluster || null})
    on conflict (url) do nothing
  `;
}

function resolveSnapshot(item: CheckIn): { shape: Shape; cluster: string } {
  const known = snapshotFor(item.handle);
  if (known) return { shape: known.shape, cluster: known.cluster || "" };
  if (item.shape && (SHAPES as string[]).includes(item.shape)) {
    return { shape: item.shape, cluster: item.cluster || "" };
  }
  if (item.role === "Founder") return { shape: "Founder", cluster: "" };
  if (item.role === "Investor") return { shape: "Investor", cluster: "" };
  return { shape: "Engineer", cluster: "" };
}

async function backfillSnapshots(sql: Awaited<ReturnType<typeof getSql>>) {
  const missing = await sql<{ handle: string }>`select distinct handle from checkins where shape is null`;
  for (const row of missing) {
    const snap = snapshotFor(row.handle);
    if (!snap) continue;
    await sql`update checkins set shape = ${snap.shape}, cluster = ${snap.cluster || null} where handle = ${row.handle} and shape is null`;
  }
}

const MONTHS: Record<string, string> = {
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  may: "05",
  jun: "06",
  jul: "07",
  aug: "08",
  sep: "09",
  oct: "10",
  nov: "11",
  dec: "12",
};

function parsePostedOn(value: string): string | null {
  const iso = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) return value;
  const full = value.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/);
  if (full) {
    const month = MONTHS[full[2].toLowerCase()];
    if (!month) return null;
    return `${full[3]}-${month}-${full[1].padStart(2, "0")}`;
  }
  const monthYear = value.match(/^([A-Za-z]{3}) (\d{4})$/);
  if (monthYear) {
    const month = MONTHS[monthYear[1].toLowerCase()];
    if (!month) return null;
    return `${monthYear[2]}-${month}-01`;
  }
  return null;
}

function townCutoff(now = new Date()): string {
  const key = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() - 2);
  return date.toISOString().slice(0, 10);
}

function toCheckIn(row: Row): CheckIn {
  const role = ROLES.has(row.role) ? (row.role as CheckIn["role"]) : "Operator";
  const shape = row.shape && (SHAPES as string[]).includes(row.shape) ? (row.shape as Shape) : undefined;
  return {
    name: row.name,
    handle: row.handle,
    role,
    org: row.org,
    when: row.when_label,
    quote: row.quote,
    url: row.url,
    shape,
    cluster: row.cluster || undefined,
  };
}
