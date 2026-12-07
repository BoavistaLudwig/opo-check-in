import { CHECKINS_UPDATED_AT, HISTORY, IN_TOWN, type Board, type CheckIn } from "@/data/checkins";
import { EVENTS, eventsInWindow, type CityEvent } from "@/data/events";

export function fallbackBoard(now = new Date()): Board {
  return {
    now: IN_TOWN,
    past: HISTORY,
    events: eventsInWindow(EVENTS, now),
    checkinsUpdatedAt: CHECKINS_UPDATED_AT,
  };
}

function lisbonDay(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function isCheckIn(value: unknown): value is CheckIn {
  if (!value || typeof value !== "object") return false;
  const item = value as CheckIn;
  return typeof item.name === "string" && typeof item.url === "string";
}

/** Apply the three-day town window and the fourteen-day event window. */
export function presentBoard(raw: unknown, now = new Date()): Board | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;
  const nowRows = Array.isArray(record.now) ? record.now.filter(isCheckIn) : null;
  const pastRows = Array.isArray(record.past) ? record.past.filter(isCheckIn) : null;
  const events = Array.isArray(record.events) ? (record.events as CityEvent[]) : null;
  if (!nowRows || !pastRows || !events) return null;
  const cutoff = lisbonDay(new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000));
  const past = [...pastRows];
  const current: CheckIn[] = [];
  for (const item of nowRows) {
    const posted = (item as CheckIn & { postedOn?: string }).postedOn;
    if (posted && posted < cutoff) past.push(item);
    else current.push(item);
  }
  return {
    now: current,
    past,
    events: eventsInWindow(events, now),
    checkinsUpdatedAt: typeof record.checkinsUpdatedAt === "string" ? record.checkinsUpdatedAt : CHECKINS_UPDATED_AT,
  };
}
