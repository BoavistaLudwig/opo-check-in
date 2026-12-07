export type CityEvent = {
  name: string;
  startsAt: string;
  place: string;
  city: "Porto" | "Gaia" | "Matosinhos";
  price: string;
  url: string;
  note: string;
};

/** Startup events in greater Porto. The page keeps the next fourteen Lisbon days. */
export const EVENTS: CityEvent[] = [
  {
    name: "Hangout #57 | Reverse PITCH!",
    startsAt: "2026-11-25T17:30:00+00:00",
    place: "Edifício Transparente, Via do Castelo do Queijo",
    city: "Porto",
    price: "Free",
    url: "https://luma.com/j9dh7fpx",
    note: "Investors pitch themselves to founders. Last Hangout of the year. Also online and in Lisbon.",
  },
  {
    name: "BEYOND AI, Porto Edition",
    startsAt: "2026-12-03T00:00:00+00:00",
    place: "Terminal de Cruzeiros do Porto de Leixões",
    city: "Matosinhos",
    price: "Invite",
    url: "https://x.com/AGIBOT_EU/status/2123773118317580690",
    note: "Physical AI and humanoid robotics, with live demos. Private event for leaders. Organized by SDATA AI and AGIBOT EU.",
  },
  {
    name: "BPCC AI Connect",
    startsAt: "2026-12-04T17:30:00+00:00",
    place: "Católica Porto SBE",
    city: "Porto",
    price: "Members free · Non-members €20+VAT",
    url: "https://bpcc.pt/events/bpcc-ai-connect-from-what-ai-says-to-what-ai-does-4-december-2026-1730-2000-catolica-porto-sbe-%C2%B7-session-in-english/",
    note: "From what AI says to what AI does. Session in English with Ricardo Ribeiro. Topics voted by registrants.",
  },
];

function lisbonDay(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function eventsInWindow(events: CityEvent[], now = new Date()): CityEvent[] {
  const days = new Set<string>();
  const cursor = new Date(now);
  for (let i = 0; i < 14; i += 1) {
    days.add(lisbonDay(cursor));
    cursor.setTime(cursor.getTime() + 24 * 60 * 60 * 1000);
  }
  return events
    .filter((event) => days.has(lisbonDay(new Date(event.startsAt))))
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}

export function eventsThisWindow(now = new Date()): CityEvent[] {
  return eventsInWindow(EVENTS, now);
}

export function eventWhen(iso: string): { day: string; time: string } {
  const date = new Date(iso);
  const day = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Lisbon",
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Lisbon",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
  return { day, time };
}
