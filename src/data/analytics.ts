import type { CheckIn } from "@/data/checkins";

export type Shape = "Advocate" | "Founder" | "Engineer" | "Investor";

export const SHAPES: Shape[] = ["Advocate", "Founder", "Engineer", "Investor"];

export type Snapshot = {
  shape: Shape;
  job: string;
  origin: string;
  cluster?: string;
};

/** Profile at the moment we looked. Used to fill history rows that predate the snapshot. */
export const SNAPSHOTS: Record<string, Snapshot> = {
  "@nicolas_frankel": { shape: "Advocate", job: "Developer Advocate", origin: "Switzerland", cluster: "Java" },
  "@eddiejaoude": { shape: "Advocate", job: "Developer Advocate", origin: "United Kingdom" },
  "@barisergin": { shape: "Founder", job: "Founder", origin: "Portugal" },
  "@ivar_grimstad": { shape: "Advocate", job: "Developer Advocate", origin: "Sweden", cluster: "Java" },
  "@alina_yurenko": { shape: "Advocate", job: "Developer Advocate", origin: "Switzerland", cluster: "Java" },
  "@therealdanvega": { shape: "Advocate", job: "Developer Advocate", origin: "United States", cluster: "Java" },
  "@meteatamel": { shape: "Advocate", job: "Developer Advocate", origin: "United States" },
  "@thealepalombo": { shape: "Founder", job: "Founder", origin: "United States" },
  "@k_cieslak": { shape: "Engineer", job: "Engineer", origin: "Poland" },
  "@rmelogli": { shape: "Founder", job: "Founder", origin: "Italy" },
  "@agbedesamueld": { shape: "Advocate", job: "Developer Advocate", origin: "Nigeria", cluster: "Redis" },
  "@nickbrutyan": { shape: "Founder", job: "Founder", origin: "Armenia" },
  "@andymac3d": { shape: "Engineer", job: "Engineer", origin: "United Kingdom" },
  "@luketucker": { shape: "Investor", job: "Investor", origin: "United States" },
  "@luisoala": { shape: "Founder", job: "Founder", origin: "Germany" },
  "@raphaeldelio": { shape: "Engineer", job: "Engineer", origin: "Netherlands", cluster: "Redis" },
  "@seidewitz": { shape: "Engineer", job: "Systems Architect", origin: "United States" },
  "@chain4energy": { shape: "Founder", job: "Founder", origin: "Poland", cluster: "Energy" },
  "@benlakoff": { shape: "Investor", job: "Investor", origin: "United States" },
  "@razvanmuntian": { shape: "Founder", job: "Founder", origin: "Romania" },
  "@srchicks": { shape: "Engineer", job: "Operator", origin: "United States" },
  "@galvestiago": { shape: "Engineer", job: "Engineer", origin: "Portugal" },
};

export function snapshotFor(handle: string): Snapshot | undefined {
  return SNAPSHOTS[handle.toLowerCase()];
}

export type Person = {
  name: string;
  handle: string;
  shape: Shape;
  job: string;
  origin: string;
  cluster: string;
  posts: number;
  when: string;
};

export type Analysis = {
  people: number;
  jobs: { job: string; count: number }[];
  periods: { period: string; count: number }[];
  origins: { origin: string; count: number }[];
};

export function shapeFrom(item: CheckIn): Shape {
  const known = snapshotFor(item.handle);
  if (item.shape && SHAPES.includes(item.shape)) return item.shape;
  if (known) return known.shape;
  if (item.role === "Founder") return "Founder";
  if (item.role === "Investor") return "Investor";
  return "Engineer";
}

function jobFrom(item: CheckIn): string {
  const known = snapshotFor(item.handle);
  if (known?.job) return known.job;
  if (item.role === "Founder") return "Founder";
  if (item.role === "Investor") return "Investor";
  if (item.role === "Operator") return "Operator";
  return "Employee";
}

function originFrom(item: CheckIn): string {
  return snapshotFor(item.handle)?.origin || "";
}

function periodFrom(when: string): string {
  const match = when.match(/(\w+)\s+(\d{4})/);
  if (match) return `${match[1]} ${match[2]}`;
  const year = when.match(/\d{4}/);
  return year ? year[0] : when;
}

export function summarize(items: CheckIn[]): Analysis {
  const byHandle = new Map<string, Person>();
  for (const item of items) {
    const key = item.handle.toLowerCase();
    const existing = byHandle.get(key);
    if (existing) {
      existing.posts += 1;
      continue;
    }
    byHandle.set(key, {
      name: item.name,
      handle: item.handle,
      shape: shapeFrom(item),
      job: jobFrom(item),
      origin: originFrom(item),
      cluster: item.cluster || snapshotFor(item.handle)?.cluster || "",
      posts: 1,
      when: item.when,
    });
  }
  const people = [...byHandle.values()];

  const jobMap = new Map<string, number>();
  for (const person of people) {
    jobMap.set(person.job, (jobMap.get(person.job) ?? 0) + 1);
  }
  const jobs = [...jobMap.entries()]
    .map(([job, count]) => ({ job, count }))
    .sort((a, b) => b.count - a.count);

  const periodMap = new Map<string, number>();
  for (const item of items) {
    const period = periodFrom(item.when);
    periodMap.set(period, (periodMap.get(period) ?? 0) + 1);
  }
  const periods = [...periodMap.entries()]
    .map(([period, count]) => ({ period, count }))
    .sort((a, b) => b.count - a.count);

  const originMap = new Map<string, number>();
  for (const person of people) {
    if (!person.origin) continue;
    originMap.set(person.origin, (originMap.get(person.origin) ?? 0) + 1);
  }
  const origins = [...originMap.entries()]
    .map(([origin, count]) => ({ origin, count }))
    .sort((a, b) => b.count - a.count);

  return { people: people.length, jobs, periods, origins };
}
