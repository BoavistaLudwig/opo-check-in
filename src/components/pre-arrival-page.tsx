import { Building2, Coins, Luggage, Megaphone, Presentation, Sparkles } from "lucide-react";
import { INVESTORS, STARTUPS, VENUES, type Investor, type Startup, type Venue } from "@/data/pre-arrival";
import { ORGANIZERS, type Organizer } from "@/data/organizers";
import { CODE_UPDATED_AT } from "@/data/site";
import { asset, sitePath } from "@/lib/base";
import { checkedStamp } from "@/lib/format";
import { SiteFooter, SiteHeader, Eyebrow } from "./layout";

const btn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-colors";

export function PreArrivalPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": ORGANIZERS.flatMap((o) => [
      {
        "@type": "Organization",
        name: o.name,
        description: o.oneLiner,
        url: o.contactUrl,
        knowsAbout: o.categories,
      },
      ...o.events.map((e) => ({
        "@type": "Event",
        name: e.name,
        startDate: e.date,
        url: e.url,
        location: { "@type": "Place", name: e.venue, address: "Porto" },
        organizer: { "@type": "Organization", name: o.name },
      })),
    ]),
  };

  return (
    <div id="top" className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader page="pre-arrival" />
      <main>
        <section className="relative overflow-hidden text-paper">
          <img
            src={asset("/parque-cidade.jpg")}
            alt="Parque da Cidade, Porto, in morning light"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="hero-scrim absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-5xl px-5 py-16 sm:py-24">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-glaze uppercase">
              <Luggage className="size-3.5" aria-hidden="true" />
              Pre-arrival
            </p>
            <h1 className="mt-4 max-w-xl font-serif text-5xl leading-none">Before you land.</h1>
            <p className="mt-5 max-w-md text-base text-glaze">
              Coming to Porto for the startup scene? Here's who's building, who's investing and where to host your own meetup, so you arrive with a plan.
            </p>
            <ChecklistTicket />
            <ul className="mt-12 grid max-w-2xl gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <Building2 className="size-4 text-paper" aria-hidden="true" />
                  Startups & investors
                </p>
                <p className="mt-1 text-glaze">Who builds and who funds.</p>
              </li>
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <Megaphone className="size-4 text-paper" aria-hidden="true" />
                  Organizers
                </p>
                <p className="mt-1 text-glaze">Who already runs the room.</p>
              </li>
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <Presentation className="size-4 text-paper" aria-hidden="true" />
                  Venues
                </p>
                <p className="mt-1 text-glaze">Rooms with projector and mic.</p>
              </li>
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <Sparkles className="size-4 text-paper" aria-hidden="true" />
                  Kept current
                </p>
                <p className="mt-1 text-glaze">Grok bot adds new entries over time.</p>
              </li>
            </ul>
          </div>
        </section>

        <section id="startups" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<Building2 className="size-3.5" aria-hidden="true" />}>Startups</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Who's building here.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              A few of the companies that put Porto on the map. The full directory lives on the ScaleUp Porto map.
            </p>
            <ul className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
              {STARTUPS.map((s) => (
                <StartupCard key={s.name} item={s} />
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              See the full list on the{" "}
              <a href="https://map.scaleupporto.pt/dashboard" target="_blank" rel="noreferrer" className="text-tile hover:underline">
                ScaleUp Porto map
              </a>
              .
            </p>
          </div>
        </section>

        <section id="investors" className="scroll-mt-20 border-t border-line bg-card">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<Coins className="size-3.5" aria-hidden="true" />}>Investors</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Who writes checks.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Funds based in Porto that actively invest in early-stage startups. Know the ticket size and focus before you reach out.
            </p>
            <ul className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
              {INVESTORS.map((i) => (
                <InvestorCard key={i.name} item={i} />
              ))}
            </ul>
          </div>
        </section>

        <section id="organizers" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<Megaphone className="size-3.5" aria-hidden="true" />}>Organizers</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Who's hosting.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              The communities and people behind Porto's meetups, talks and startup nights. Planning your own event? Co-host, sponsor or speak with someone who already has the audience.
            </p>
            <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
              {[...ORGANIZERS]
                .sort((a, b) => (b.events[0]?.date ?? "").localeCompare(a.events[0]?.date ?? ""))
                .map((o) => (
                  <OrganizerCard key={o.name} item={o} />
                ))}
            </ul>
            <p className="mt-6 text-xs text-faint">
              Organize events in Porto and want to be listed, updated or removed? Post on X and tag us.
            </p>
          </div>
        </section>

        <section id="venues" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<Presentation className="size-3.5" aria-hidden="true" />}>Venues</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Rooms for your own meetup.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Central Porto spaces that host frequent meetups for founders, developers and advocates. Plug-and-play rooms for 25–75 people — projector, Wi-Fi and easy booking — so you can showcase an API, network or run a talk without university bureaucracy.
            </p>
            <ul className="mt-8 flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
              {VENUES.map((v, i) => (
                <VenueCard key={v.name} item={v} n={String(i + 1).padStart(2, "0")} />
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-line bg-card">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-4 px-5 py-16 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md font-serif text-2xl text-ink">Landed? Post on X that you're in Porto and you're on the board.</p>
            <a href={sitePath("/#arrivals")} className={`${btn} bg-tile !font-extrabold text-paper hover:bg-tile-deep`}>
              Go to Arrivals →
            </a>
          </div>
        </section>
      </main>
      <SiteFooter
        checkinsUpdatedAt={CODE_UPDATED_AT}
        photoCredits="Parque da Cidade and venue photos from public sources."
      />
    </div>
  );
}

function ChecklistTicket() {
  return (
    <div className="mt-10 flex max-w-xl flex-col overflow-hidden rounded-2xl shadow-lg sm:flex-row">
      <div className="relative flex-[7] bg-[#F5F0E6] px-5 py-4 text-ink">
        <div className="flex items-center justify-between text-[10px] tracking-widest text-muted uppercase">
          <span>Pre-flight checklist</span>
          <span>Startup class</span>
        </div>
        <ul className="mt-3 divide-y divide-line">
          <CheckRow n="01" label="Know who's building" section="Startups" count={STARTUPS.length} href="#startups" />
          <CheckRow n="02" label="Know who writes checks" section="Investors" count={INVESTORS.length} href="#investors" />
          <CheckRow n="03" label="Know who hosts" section="Organizers" count={ORGANIZERS.length} href="#organizers" />
          <CheckRow n="04" label="Find a room" section="Venues" count={VENUES.length} href="#venues" />
        </ul>
      </div>
      <a
        href="#startups"
        className="group relative flex flex-[3] flex-col items-center justify-center bg-tile px-4 py-5 text-center text-paper transition-transform hover:translate-x-0.5 hover:-translate-y-0.5 sm:border-l sm:border-dashed sm:border-paper/40"
      >
        <span className="text-[10px] tracking-widest uppercase">Gate</span>
        <span className="mt-1 font-serif text-lg leading-tight">Start here ↓</span>
      </a>
    </div>
  );
}

function CheckRow({ n, label, section, count, href }: { n: string; label: string; section: string; count: number; href: string }) {
  return (
    <li>
      <a href={href} className="group flex items-center gap-3 py-2.5">
        <span className="grid size-4 place-items-center rounded-sm border border-line group-hover:bg-tile group-hover:text-paper">
          <span className="hidden text-[10px] group-hover:block">✓</span>
        </span>
        <span className="font-serif text-sm tabular-nums text-faint">{n}</span>
        <span className="flex-1 text-sm">{label}</span>
        <span className="text-xs text-muted">{section} · {count}</span>
      </a>
    </li>
  );
}

function StartupCard({ item }: { item: Startup }) {
  return (
    <li className="surface w-64 shrink-0 snap-start rounded-2xl p-4">
      <p className="font-serif text-base text-ink">{item.name}</p>
      <p className="mt-1 text-sm text-muted">{item.oneLiner}</p>
      <div className="mt-2 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-widest text-tile">{item.sector}</span>
        <a href={item.url} target="_blank" rel="noreferrer" className="text-xs text-tile hover:underline">Site</a>
      </div>
      {item.curation === "bot" ? <p className="mt-1 text-[10px] text-muted">Found by bot</p> : null}
    </li>
  );
}

function InvestorCard({ item }: { item: Investor }) {
  return (
    <li className="surface w-80 shrink-0 snap-start rounded-2xl p-5">
      <p className="font-serif text-xl text-ink">{item.name}</p>
      {item.curation === "bot" ? <p className="mt-1 text-[10px] text-muted">Found by bot</p> : null}
      <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <Field label="Stage" value={item.stage} />
        <Field label="Ticket" value={item.ticket} />
        <Field label="Focus" value={item.focus} />
        <Field label="Leads rounds" value={item.leads} />
      </dl>
      <p className="mt-3 text-sm text-muted">{item.note}</p>
      <p className="mt-2 text-[10px] text-faint">{checkedStamp(item.lastVerified)}</p>
      <div className="mt-3 flex gap-3 text-sm">
        <a href={item.url} target="_blank" rel="noreferrer" className="text-tile hover:underline">Website</a>
        {item.x ? <a href={item.x} target="_blank" rel="noreferrer" className="text-tile hover:underline">X</a> : null}
      </div>
    </li>
  );
}

function VenueCard({ item, n }: { item: Venue; n: string }) {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.address + " Porto")}`;
  return (
    <li className="surface relative w-80 flex-none snap-start overflow-hidden rounded-2xl">
      {item.image ? (
        <img src={asset(item.image)} alt={item.name} className="aspect-[16/9] w-full object-cover" />
      ) : (
        <div className="aspect-[16/9] bg-card" />
      )}
      <span className="absolute top-3 left-3 grid size-10 place-items-center rounded-full bg-tile text-paper font-serif text-sm tabular-nums">
        {n}
      </span>
      <div className="p-5">
        <p className="font-serif text-xl text-ink">{item.name}</p>
        {item.curation === "bot" ? <p className="mt-1 text-[10px] text-muted">Found by bot</p> : null}
        <p className="text-sm text-muted">{item.area}</p>
        <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <Field label="Seats" value={item.seats} />
          <Field label="Projector" value={item.projector} />
          <Field label="Mic/sound" value={item.sound} />
          <Field label="Best for" value={item.bestFor.join(", ")} />
        </dl>
        <p className="mt-3 text-sm text-muted">{item.note}</p>
        <p className="mt-2 text-[10px] text-faint">{checkedStamp(item.lastVerified)}</p>
        <div className="mt-3 flex gap-3 text-sm">
          <a href={maps} target="_blank" rel="noreferrer" className="text-tile hover:underline">{item.address}</a>
          <a href={item.bookingUrl} target="_blank" rel="noreferrer" className="text-tile hover:underline">Book</a>
        </div>
      </div>
    </li>
  );
}

function OrganizerCard({ item }: { item: Organizer }) {
  const last = item.events[0];
  const log = item.events.slice(0, 3);
  return (
    <li className="surface flex w-[26rem] shrink-0 snap-start flex-col rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-serif text-xl text-ink">{item.name}</p>
          {item.curation === "bot" ? <p className="mt-1 text-[10px] text-muted">Found by bot</p> : null}
          <p className="mt-1 font-mono text-[10px] tracking-widest text-tile uppercase">
            {item.categories.join(" · ")}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[10px] tracking-widest text-faint uppercase">
          <span
            className={`size-2 rounded-full ${item.status === "ACTIVE" ? "bg-emerald-500" : "bg-stone-400"}`}
            aria-hidden="true"
          />
          {item.status}
        </span>
      </div>
      <p className="mt-3 text-sm text-muted">{item.oneLiner}</p>
      <dl className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <Field label="Cadence" value={item.cadence || "—"} />
        <Field label="Usual venue" value={item.usualVenue || "—"} />
        <Field label="Platform" value={item.platform || "—"} />
        <Field label="Events" value={String(item.events.length)} />
      </dl>
      {log.length > 0 ? (
        <div className="mt-4 overflow-hidden rounded-xl bg-[#161514]">
          <div className="border-b border-[#2a2826] px-3 py-2 font-mono text-[10px] tracking-widest text-[#E8A33D]">
            FLIGHT LOG
          </div>
          <ul>
            {log.map((e) => (
              <li key={e.url + e.date} className="border-t border-[#2a2826]">
                <a
                  href={e.url}
                  target="_blank"
                  rel="noreferrer"
                  className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-2 px-3 py-2 font-mono text-xs tracking-wide text-[#EDE6D6] hover:bg-white/5"
                >
                  <span className="tabular-nums text-[#E8A33D]">{formatEventDate(e.date)}</span>
                  <span className="truncate">{e.name}</span>
                  <span className="truncate text-[#8A8478]">{e.venue}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {item.people.length > 0 ? (
        <p className="mt-3 text-xs text-muted">
          Organized by{" "}
          {item.people.map((p, i) => (
            <span key={p.name}>
              {i > 0 ? ", " : null}
              {p.x ? (
                <a href={p.x} target="_blank" rel="noreferrer" className="text-tile hover:underline">
                  {p.name}
                </a>
              ) : (
                p.name
              )}
            </span>
          ))}
        </p>
      ) : null}
      <div className="mt-auto pt-4">
        <a
          href={item.contactUrl}
          target="_blank"
          rel="noreferrer"
          className={`${btn} bg-tile text-paper hover:bg-tile-deep`}
        >
          Get in touch →
        </a>
        <p className="mt-2 text-[10px] text-faint">
          {checkedStamp(item.lastVerified)}
          {last ? ` · last event ${formatEventDate(last.date)}` : ""}
        </p>
      </div>
    </li>
  );
}

function formatEventDate(iso: string) {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const mon = months[Number(m) - 1] ?? m;
  return `${d}${mon}`;
}

function Field({ label, value }: { label: string; value: string }) {
  if (!value || value === "—" || value === "Unknown" || value === "N/A") return null;
  return (
    <div>
      <dt className="tracking-widest text-faint uppercase">{label}</dt>
      <dd className="mt-0.5 font-semibold text-ink">{value}</dd>
    </div>
  );
}




