import { useMemo, useState } from "react";
import { Briefcase, Coffee, Footprints, Heart, Map as MapIcon, Sparkles, Sun, Users } from "lucide-react";
import { BREAKFAST, CATEGORIES, PLACES, RUN_ROUTE, TEAM_BUILDING, ALIADOS, type WorkCategory } from "@/data/workcation";
import { CODE_UPDATED_AT } from "@/data/site";
import { asset, sitePath } from "@/lib/base";
import { SiteFooter, SiteHeader, Eyebrow } from "./layout";
import { WorkcationMap } from "./workcation-map";

const btn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-colors";

const WEEK = [
  ["MON", "Arrive, settle into coworking", "Check in, walk Ribeira"],
  ["TUE", "Focus day, escape room after work", "Beach day in Foz"],
  ["WED", "Team breakfast at a hotel, then workshop at a venue", "Douro boat trip"],
  ["THU", "Half day, Port cellar visit in Gaia together", "Joins the cellar visit"],
  ["FRI", "Morning run, wrap-up, team dinner", "Shopping for Duty Free gifts"],
] as const;

const WHY = [
  ["Walkable", "The centre, the river and most of what you need are a short walk apart."],
  ["Safe", "Relaxed streets, day and night, with or without kids."],
  ["Plug and play", "Rooms, cafés and activities you can book and use without a local fix."],
  ["Ocean and river", "Surf at Matosinhos, sunsets at Foz, boat trips on the Douro."],
  ["Easy to reach", "Direct flights from across Europe and beyond, with the airport a short metro ride from the centre."],
  ["Always something on", "Festivals, markets, concerts and a startup scene that meets every week."],
] as const;

export function WorkcationPage() {
  const [runNonce, setRunNonce] = useState(0);
  const counts = useMemo(() => {
    const c = Object.fromEntries(CATEGORIES.map((cat) => [cat.id, 0])) as Record<WorkCategory, number>;
    for (const place of PLACES) c[place.category] += 1;
    return c;
  }, []);
  const work = counts.coworking + counts.cafe;
  const play = counts.escape + counts.activity;
  const host = counts.venue;
  const walkable = PLACES.filter((p) => haversine(ALIADOS.lat, ALIADOS.lng, p.lat, p.lng) <= 2.4).length;
  const routeKm = routeLength(RUN_ROUTE);

  function showRoute() {
    setRunNonce((value) => value + 1);
    document.getElementById("map")?.scrollIntoView({ behavior: "smooth" });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristDestination",
        name: "Porto",
        description:
          "A compact, walkable city for team work-cations, company retreats and family-friendly workations.",
        url: "https://opo.check-in/workcation",
      },
      ...CATEGORIES.map((cat) => ({
        "@type": "ItemList",
        name: cat.label,
        itemListElement: PLACES.filter((p) => p.category === cat.id).map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.name,
          url: p.bookingUrl || p.mapUrl,
        })),
      })),
    ],
  };

  return (
    <div id="top" className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader page="workcation" />
      <main>
        <section className="relative overflow-hidden text-paper">
          <img
            src={asset("/porto-old-town.jpg")}
            alt="Ribeira and the Douro at golden hour, Porto"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="hero-scrim absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-5xl px-5 py-16 sm:py-24">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-glaze uppercase">
              <Sun className="size-3.5" aria-hidden="true" />
              Work-Cation
            </p>
            <h1 className="mt-4 max-w-xl font-serif text-5xl leading-none">Work here. Stay a while.</h1>
            <p className="mt-5 max-w-md text-base text-glaze">
              Porto is made for team work-cations: walkable, safe, ready for plug and play. Bring the team, bring the family, and plan the whole week on foot.
            </p>
            <GroupBooking work={work} play={play} host={host} />
            <ul className="mt-12 grid max-w-2xl gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <MapIcon className="size-4 text-paper" aria-hidden="true" />
                  Walkable
                </p>
                <p className="mt-1 text-glaze">{walkable} of {PLACES.length} places within 30 minutes on foot of Avenida dos Aliados.</p>
              </li>
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <Users className="size-4 text-paper" aria-hidden="true" />
                  Team-ready
                </p>
                <p className="mt-1 text-glaze">Group activities, rooms and venues.</p>
              </li>
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <Heart className="size-4 text-paper" aria-hidden="true" />
                  Family-friendly
                </p>
                <p className="mt-1 text-glaze">Safe, relaxed, easy with kids.</p>
              </li>
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <Sparkles className="size-4 text-paper" aria-hidden="true" />
                  Kept current
                </p>
                <p className="mt-1 text-glaze">Grok bot adds new places over time.</p>
              </li>
            </ul>
          </div>
        </section>

        <section id="map" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<MapIcon className="size-3.5" aria-hidden="true" />}>The Map</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">A walkable work-cation map of Porto.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Coworking spaces, laptop-friendly cafés, escape rooms, team activities and event venues on one map. Toggle what you need and plan your team offsite on foot.
            </p>
            <WorkcationMap runNonce={runNonce} />
          </div>
        </section>

        <section id="why-porto" className="scroll-mt-20 border-t border-line bg-card">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<Briefcase className="size-3.5" aria-hidden="true" />}>Why Porto</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Why Porto works for a team work-cation.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              A city small enough to walk and big enough never to run out of things to do. Teams get focus, families get a holiday, and nobody needs a car.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {WHY.map(([label, line]) => (
                <li key={label} className="surface rounded-2xl p-5">
                  <p className="font-serif text-xl text-ink">{label}</p>
                  <p className="mt-2 text-sm text-muted">{line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="sample-week" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<Briefcase className="size-3.5" aria-hidden="true" />}>Sample Week</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">A plug-and-play team offsite in Porto.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              One way to plan five days. Swap anything for something on the map.
            </p>
            <WeekBoard />
          </div>
        </section>

        <section id="team-building" className="scroll-mt-20 border-t border-line bg-card">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<Users className="size-3.5" aria-hidden="true" />}>Team Building</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Activities a team can book and use.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Escape rooms, sailing, cooking, VR and more. Every place here books private groups. The Corporate tag means the place says it can tailor the session.
            </p>
            <ul className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
              {TEAM_BUILDING.map((item) => (
                <li key={item.name} className="w-72 shrink-0 snap-start">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block overflow-hidden rounded-2xl border border-line bg-paper shadow-sm transition-colors hover:border-tile"
                  >
                    <img src={asset(item.image)} alt={`${item.name} in Porto`} className="h-40 w-full object-cover" />
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-serif text-lg text-ink">{item.name}</p>
                        <span className="shrink-0 rounded-full bg-tile/10 px-2 py-0.5 text-[10px] tracking-widest text-tile uppercase">{item.tag}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted">{item.oneLiner}</p>
                      <p className="mt-2 text-xs text-faint">{item.area} · {item.size}</p>
                      <p className="mt-2 text-xs text-muted">{item.customize}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">Found by bot. Checked Dec 2026.</p>
          </div>
        </section>

        <section id="breakfast" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<Coffee className="size-3.5" aria-hidden="true" />}>Breakfast</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Meet for breakfast, wherever you stay.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Some of the team takes an apartment with the kids, others want a quiet hotel room. Every morning, everyone can still sit down together at one of Porto's best hotel breakfasts, without being a guest.
            </p>
            <BreakfastPass />
            <p className="mt-4 max-w-lg text-xs text-muted">
              Planning for a larger group? Morning Club also offers private breakfasts.
            </p>
          </div>
        </section>

        <section id="run" className="scroll-mt-20 border-t border-line bg-card">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<Footprints className="size-3.5" aria-hidden="true" />}>Run</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Run Porto before work.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              About {routeKm.toFixed(1)} km, flat, riverside and seafront. A full-city loop from Campanhã along the Douro to the coast and back through Boavista.
            </p>
            <button type="button" onClick={showRoute} className={`${btn} mt-6 bg-tile !font-extrabold text-paper hover:bg-tile-deep`}>
              Show route on map ↑
            </button>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-4 px-5 py-16 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md font-serif text-2xl text-ink">Planning the trip? Start with Pre-Arrival.</p>
            <a href={sitePath("/pre-arrival")} className={`${btn} bg-tile !font-extrabold text-paper hover:bg-tile-deep`}>
              Go to Pre-Arrival →
            </a>
          </div>
        </section>
      </main>
      <SiteFooter
        checkinsUpdatedAt={CODE_UPDATED_AT}
        photoCredits="Ribeira by bvi4092, CC BY 2.0. Activity photos are illustrative covers. Map tiles by OpenFreeMap, © OpenMapTiles, data from OpenStreetMap."
      />
    </div>
  );
}

function BreakfastPass() {
  return (
    <div className="mt-8 flex max-w-xl flex-col overflow-hidden rounded-2xl shadow-lg sm:flex-row">
      <div className="relative flex-[7] bg-[#F5F0E6] px-5 py-4 text-ink">
        <div className="flex items-center justify-between text-[10px] tracking-widest text-muted uppercase">
          <span>Breakfast pass</span>
          <span>Porto & Gaia</span>
        </div>
        <p className="mt-3 font-serif text-2xl text-ink">{BREAKFAST.name}</p>
        <p className="mt-1 text-sm text-muted">{BREAKFAST.oneLiner}</p>
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:grid-cols-4">
          <div>
            <dt className="tracking-widest text-muted uppercase">Hotels</dt>
            <dd className="mt-0.5 font-medium">{BREAKFAST.hotels}</dd>
          </div>
          <div>
            <dt className="tracking-widest text-muted uppercase">Price</dt>
            <dd className="mt-0.5 font-medium">{BREAKFAST.priceRange}</dd>
          </div>
          <div>
            <dt className="tracking-widest text-muted uppercase">Served</dt>
            <dd className="mt-0.5 font-medium">{BREAKFAST.served}</dd>
          </div>
          <div>
            <dt className="tracking-widest text-muted uppercase">Guests</dt>
            <dd className="mt-0.5 font-medium">Not required</dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-muted">Some hotels add spa access, no overnight stay needed.</p>
      </div>
      <a
        href={BREAKFAST.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex flex-[3] flex-col items-center justify-center bg-tile px-4 py-5 text-center text-paper transition-transform hover:translate-x-0.5 hover:-translate-y-0.5 sm:border-l sm:border-dashed sm:border-paper/40"
      >
        <span className="text-[10px] tracking-widest uppercase">Gate</span>
        <span className="mt-1 font-serif text-lg leading-tight">Book a table →</span>
      </a>
    </div>
  );
}

function GroupBooking({ work, play, host }: { work: number; play: number; host: number }) {
  return (
    <div className="mt-10 flex max-w-xl flex-col overflow-hidden rounded-2xl shadow-lg sm:flex-row">
      <div className="relative flex-[7] bg-[#F5F0E6] px-5 py-4 text-ink">
        <div className="flex items-center justify-between text-[10px] tracking-widest text-muted uppercase">
          <span>Group booking</span>
          <span>Work-Cation class</span>
        </div>
        <ul className="mt-3 divide-y divide-line">
          <Row n="01" label="Work" section="Coworking & cafés" count={work} href="#map" />
          <Row n="02" label="Play" section="Team activities & escape rooms" count={play} href="#map" />
          <Row n="03" label="Host" section="Event venues" count={host} href="#map" />
        </ul>
      </div>
      <a
        href="#map"
        className="group relative flex flex-[3] flex-col items-center justify-center bg-tile px-4 py-5 text-center text-paper transition-transform hover:translate-x-0.5 hover:-translate-y-0.5 sm:border-l sm:border-dashed sm:border-paper/40"
      >
        <span className="text-[10px] tracking-widest uppercase">Gate</span>
        <span className="mt-1 font-serif text-lg leading-tight">Open the map ↓</span>
      </a>
    </div>
  );
}

function Row({ n, label, section, count, href }: { n: string; label: string; section: string; count: number; href: string }) {
  return (
    <li>
      <a href={href} className="group flex items-center gap-3 py-2.5">
        <span className="font-serif text-sm tabular-nums text-faint">{n}</span>
        <span className="text-sm">{label}</span>
        <span className="flex-1 border-b border-dotted border-line" aria-hidden="true" />
        <span className="text-xs text-muted">{section} · {count}</span>
      </a>
    </li>
  );
}

function haversine(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function routeLength(points: [number, number][]): number {
  let km = 0;
  for (let i = 1; i < points.length; i++) {
    km += haversine(points[i - 1][0], points[i - 1][1], points[i][0], points[i][1]);
  }
  return km;
}

function WeekBoard() {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl bg-[#161514] shadow-[0_12px_30px_rgba(0,0,0,.18)]">
      <div className="flex items-center justify-between border-b border-[#2a2826] px-4 py-3 font-mono text-xs tracking-widest text-[#E8A33D]">
        <span>SAMPLE WEEK · OPO</span>
        <span>TEAM / FAMILY</span>
      </div>
      <div className="hidden grid-cols-[4rem_1fr_1fr] gap-2 px-4 py-2 text-[10px] tracking-widest text-[#8A8478] sm:grid">
        <span>DAY</span>
        <span>TEAM</span>
        <span>FAMILY</span>
      </div>
      <ul>
        {WEEK.map(([day, team, family]) => (
          <li key={day} className="border-t border-[#2a2826] px-4 py-3 font-mono text-sm tracking-wide text-[#EDE6D6]">
            <div className="grid gap-1 sm:grid-cols-[4rem_1fr_1fr] sm:items-center sm:gap-2">
              <span className="text-[#E8A33D]">{day}</span>
              <span>{team.startsWith("Team breakfast") ? (
                <>
                  <a href="#breakfast" className="underline">Team breakfast</a>
                  {team.slice("Team breakfast".length)}
                </>
              ) : team}</span>
              <span className="text-[#C9C2B4]">
                {family.includes("Duty Free") ? (
                  <>
                    Shopping for <a href={sitePath("/duty-free")} className="underline">Duty Free gifts</a>
                  </>
                ) : (
                  family
                )}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
