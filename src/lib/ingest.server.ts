import { timingSafeEqual } from "node:crypto";
import { EVENTS, eventsInWindow, type CityEvent } from "@/data/events";
import { SHAPES, snapshotFor, type Shape } from "@/data/analytics";
import type { CheckIn } from "@/data/checkins";
import { getSql, type Sql } from "@/lib/db";

/** Bearer token for POST /api/board. Override with BOARD_INGEST_TOKEN. */
const BOARD_TOKEN = "7908a15528dfa23ffe7cca10e0fdbd06e9a798f8410973c7";

const ROLES = new Set(["Founder", "Investor", "Employee", "Operator"]);
const CITIES = new Set(["Porto", "Gaia", "Matosinhos"]);
const STATUS_URL = /^https:\/\/(?:x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const HTTP_URL = /^https:\/\/\S+$/;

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

export function boardToken(): string {
  const fromEnv = process.env.BOARD_INGEST_TOKEN?.trim();
  return fromEnv || BOARD_TOKEN;
}

export function tokenMatches(header: string | null): boolean {
  if (!header) return false;
  const presented = header.replace(/^Bearer\s+/i, "").trim();
  const expected = boardToken();
  const a = Buffer.from(presented);
  const b = Buffer.from(expected);
  if (a.length !== b.length || a.length === 0) return false;
  return timingSafeEqual(a, b);
}

type VisitorIn = CheckIn & { postedOn: string };

export type IngestResult = {
  ok: true;
  visitors: number;
  events: number;
  removedVisitors: number;
  removedEvents: number;
  skipped: number;
};

export async function ingestBoard(body: unknown): Promise<IngestResult> {
  const record = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const visitors = Array.isArray(record.visitors) ? record.visitors : [];
  const events = Array.isArray(record.events) ? record.events : [];
  const removeVisitors = stringList(record.removeVisitors);
  const removeEvents = stringList(record.removeEvents);
  const sql = await getSql();
  await seedEventsIfEmpty(sql);

  let visitorCount = 0;
  let eventCount = 0;
  let skipped = 0;

  for (const entry of visitors) {
    const item = cleanVisitor(entry);
    if (!item) {
      skipped += 1;
      continue;
    }
    const snap = resolveSnapshot(item);
    await sql`
      insert into checkins (url, name, handle, role, org, when_label, quote, lane, posted_on, shape, cluster)
      values (
        ${item.url},
        ${item.name},
        ${item.handle},
        ${item.role},
        ${item.org},
        ${item.when},
        ${item.quote},
        ${item.postedOn >= townCutoff() ? "now" : "past"},
        ${item.postedOn}::date,
        ${snap.shape},
        ${snap.cluster || null}
      )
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
    visitorCount += 1;
  }

  for (const entry of events) {
    const item = cleanEvent(entry);
    if (!item) {
      skipped += 1;
      continue;
    }
    await sql`
      insert into events (url, name, starts_at, place, city, price, note)
      values (
        ${item.url},
        ${item.name},
        ${item.startsAt}::timestamptz,
        ${item.place},
        ${item.city},
        ${item.price},
        ${item.note}
      )
      on conflict (url) do update set
        name = excluded.name,
        starts_at = excluded.starts_at,
        place = excluded.place,
        city = excluded.city,
        price = excluded.price,
        note = excluded.note,
        updated_at = now()
    `;
    eventCount += 1;
  }

  let removedVisitors = 0;
  for (const url of removeVisitors) {
    if (!STATUS_URL.test(url)) continue;
    const rows = await sql<{ url: string }>`delete from checkins where url = ${url} returning url`;
    removedVisitors += rows.length;
  }
  let removedEvents = 0;
  for (const url of removeEvents) {
    if (!HTTP_URL.test(url)) continue;
    const rows = await sql<{ url: string }>`delete from events where url = ${url} returning url`;
    removedEvents += rows.length;
  }

  if (visitorCount > 0 || removedVisitors > 0) {
    await sql`update checkin_meta set checkins_updated_at = now(), note = 'bot' where id = 1`;
  }

  return { ok: true, visitors: visitorCount, events: eventCount, removedVisitors, removedEvents, skipped };
}

export async function eventsForBoard(now = new Date()): Promise<CityEvent[]> {
  const sql = await getSql();
  await seedEventsIfEmpty(sql);
  const rows = await sql<{
    url: string;
    name: string;
    starts_at: string | Date;
    place: string;
    city: string;
    price: string;
    note: string;
  }>`select url, name, starts_at, place, city, price, note from events order by starts_at`;
  const events: CityEvent[] = [];
  for (const row of rows) {
    if (!CITIES.has(row.city)) continue;
    const startsAt = row.starts_at instanceof Date ? row.starts_at.toISOString() : String(row.starts_at);
    events.push({
      name: row.name,
      startsAt,
      place: row.place,
      city: row.city as CityEvent["city"],
      price: row.price,
      url: row.url,
      note: row.note,
    });
  }
  return eventsInWindow(events, now);
}

async function seedEventsIfEmpty(sql: Sql): Promise<void> {
  const existing = await sql<{ n: number }>`select count(*)::int as n from events`;
  if ((existing[0]?.n ?? 0) > 0) return;
  for (const item of EVENTS) {
    await sql`
      insert into events (url, name, starts_at, place, city, price, note)
      values (
        ${item.url},
        ${item.name},
        ${item.startsAt}::timestamptz,
        ${item.place},
        ${item.city},
        ${item.price},
        ${item.note}
      )
      on conflict (url) do nothing
    `;
  }
}

function cleanVisitor(value: unknown): VisitorIn | null {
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

function cleanEvent(value: unknown): CityEvent | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const url = typeof raw.url === "string" ? raw.url.trim() : "";
  const name = clip(raw.name, 120);
  const place = clip(raw.place, 160);
  const city = typeof raw.city === "string" ? raw.city.trim() : "";
  const price = clip(raw.price, 80);
  const note = clip(raw.note, 280);
  const startsAt = typeof raw.startsAt === "string" ? raw.startsAt.trim() : "";
  const when = Date.parse(startsAt);
  if (!HTTP_URL.test(url) || !name || !place || !CITIES.has(city) || !price || !note || Number.isNaN(when)) return null;
  return {
    name,
    startsAt: new Date(when).toISOString(),
    place,
    city: city as CityEvent["city"],
    price,
    url,
    note,
  };
}

function stringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string").map((item) => item.trim());
}

function clip(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function parsePostedOn(value: string): string | null {
  const iso = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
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
