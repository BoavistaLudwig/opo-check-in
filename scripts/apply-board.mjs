/**
 * Apply a bot payload to public/data/board.json.
 * Same shape as the old POST /api/board body:
 * { visitors, events, removeVisitors, removeEvents }
 *
 * Exit 0: file changed. Exit 2: nothing new. Exit 1: refused.
 * Never shrinks the file unless a removal list says so.
 */
import { readFileSync, writeFileSync } from "node:fs";

const FILE = new URL("../public/data/board.json", import.meta.url);
const ROLES = new Set(["Founder", "Investor", "Employee", "Operator"]);
const CITIES = new Set(["Porto", "Gaia", "Matosinhos"]);
const STATUS_URL = /^https:\/\/(?:x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const HTTP_URL = /^https:\/\/\S+$/;

const raw = readFileSync(0, "utf8").trim();
if (!raw) {
  console.log("empty payload");
  process.exit(2);
}

let payload;
try {
  payload = JSON.parse(raw);
} catch {
  console.error("invalid json");
  process.exit(1);
}

const board = JSON.parse(readFileSync(FILE, "utf8"));
if (!Array.isArray(board.now) || !Array.isArray(board.past) || !Array.isArray(board.events)) {
  console.error("board.json is not a board");
  process.exit(1);
}

const before = board.now.length + board.past.length + board.events.length;
const visitors = Array.isArray(payload.visitors) ? payload.visitors : [];
const events = Array.isArray(payload.events) ? payload.events : [];
const removeVisitors = Array.isArray(payload.removeVisitors) ? payload.removeVisitors : [];
const removeEvents = Array.isArray(payload.removeEvents) ? payload.removeEvents : [];

let added = 0;
let skipped = 0;

function townCutoff() {
  const day = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(day);
}

const cutoff = townCutoff();
const byUrl = new Map();
for (const item of [...board.past, ...board.now]) byUrl.set(item.url, item);

for (const entry of visitors) {
  if (!entry || typeof entry !== "object") {
    skipped += 1;
    continue;
  }
  const url = String(entry.url || "");
  const role = String(entry.role || "");
  if (!STATUS_URL.test(url) || !ROLES.has(role) || !entry.name || !entry.quote) {
    skipped += 1;
    continue;
  }
  const postedOn = String(entry.postedOn || entry.date || "").slice(0, 10);
  const item = {
    name: String(entry.name),
    handle: String(entry.handle || ""),
    role,
    org: String(entry.org || ""),
    when: String(entry.when || postedOn),
    quote: String(entry.quote),
    url,
    ...(postedOn ? { postedOn } : {}),
    ...(entry.shape ? { shape: entry.shape } : {}),
    ...(entry.cluster ? { cluster: entry.cluster } : {}),
  };
  const lane = postedOn && postedOn < cutoff ? "past" : "now";
  byUrl.set(url, { ...item, lane });
  added += 1;
}

for (const url of removeVisitors) {
  if (STATUS_URL.test(String(url))) byUrl.delete(String(url));
}

const now = [];
const past = [];
for (const item of byUrl.values()) {
  const postedOn = item.postedOn;
  const lane = item.lane || (postedOn && postedOn < cutoff ? "past" : "now");
  const { lane: _lane, ...rest } = item;
  (lane === "past" ? past : now).push(rest);
}

const eventByUrl = new Map(board.events.map((item) => [item.url, item]));
for (const entry of events) {
  if (!entry || typeof entry !== "object") {
    skipped += 1;
    continue;
  }
  const url = String(entry.url || "");
  const city = String(entry.city || "");
  if (!HTTP_URL.test(url) || !CITIES.has(city) || !entry.name || !entry.startsAt) {
    skipped += 1;
    continue;
  }
  eventByUrl.set(url, {
    name: String(entry.name),
    startsAt: String(entry.startsAt),
    place: String(entry.place || ""),
    city,
    price: String(entry.price || ""),
    url,
    note: String(entry.note || ""),
  });
  added += 1;
}
for (const url of removeEvents) {
  if (HTTP_URL.test(String(url))) eventByUrl.delete(String(url));
}

const next = {
  checkinsUpdatedAt: added > 0 || removeVisitors.length || removeEvents.length ? new Date().toISOString() : board.checkinsUpdatedAt,
  now,
  past,
  events: [...eventByUrl.values()].sort((a, b) => String(a.startsAt).localeCompare(String(b.startsAt))),
};
const after = next.now.length + next.past.length + next.events.length;
const removals = removeVisitors.length + removeEvents.length;
if (after < before && removals === 0) {
  console.error(`refused: board would shrink from ${before} to ${after}`);
  process.exit(1);
}
if (added === 0 && removals === 0) {
  console.log(`unchanged ${before}`);
  process.exit(2);
}
writeFileSync(FILE, `${JSON.stringify(next, null, 2)}\n`);
console.log(`visitors ${next.now.length} in town, ${next.past.length} past, events ${next.events.length}, added ${added}, skipped ${skipped}`);
