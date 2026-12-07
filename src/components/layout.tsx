import type { ReactNode } from "react";
import { CODE_UPDATED_AT } from "@/data/site";
import { sitePath } from "@/lib/base";

const NEW_LOGO = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 48" height="40" aria-label="OPO">
    <path fill="#1E4A78" fill-rule="evenodd" d="M10 0H26A10 10 0 0 1 36 10V42A6 6 0 0 1 30 48H6A6 6 0 0 1 0 42V10A10 10 0 0 1 10 0ZM14.5 6.5H21.5A1.5 1.5 0 0 1 21.5 9.5H14.5A1.5 1.5 0 0 1 14.5 6.5Z"/>
    <g fill="none" stroke="#F3EFE6" stroke-width="2.4">
      <rect x="5.20" y="17.20" width="6.00" height="7.60" rx="2.40"/>
      <rect x="24.80" y="17.20" width="6.00" height="7.60" rx="2.40"/>
      <path d="M15.00 16.00V26.00"/>
      <path d="M15.00 17.20H19.30A1.70 1.70 0 0 1 19.30 20.60H15.00"/>
    </g>
    <g fill="#F3EFE6">
      <rect x="6.75" y="31.5" width="2.2" height="9"/>
      <rect x="10.45" y="31.5" width="1.3" height="9"/>
      <rect x="13.25" y="31.5" width="3" height="9"/>
      <rect x="17.75" y="31.5" width="1.3" height="9"/>
      <rect x="20.55" y="31.5" width="2.2" height="9"/>
      <rect x="24.25" y="31.5" width="1.3" height="9"/>
      <rect x="27.05" y="31.5" width="2.2" height="9"/>
    </g>
  </svg>
);

export type PageId = "check-in" | "pre-arrival" | "workcation" | "duty-free" | "about";

const PAGE_LINKS: Record<PageId, [string, string][]> = {
  "check-in": [
    ["#arrivals", "Arrivals"],
    ["#events", "Events"],
    ["#history", "History"],
    ["#stats", "Stats"],
    ["#cafes", "Cafés"],
  ],
  "pre-arrival": [
    ["#startups", "Startups"],
    ["#investors", "Investors"],
    ["#organizers", "Organizers"],
    ["#venues", "Venues"],
  ],
  "workcation": [
    ["#map", "The Map"],
    ["#why-porto", "Why Porto"],
    ["#sample-week", "Sample Week"],
    ["#breakfast", "Breakfast"],
    ["#run", "Run"],
  ],
  "duty-free": [
    ["#taste", "Taste"],
    ["#take-home", "Take Home"],
    ["#local-insights", "Local Insights"],
  ],
  "about": [],
};

export function SiteHeader({ page }: { page: PageId }) {
  const links = PAGE_LINKS[page];
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-5">
        <div className="flex items-center">
          <a href={sitePath("/")} aria-label="OPO" className="mr-3 inline-flex items-center">
            {NEW_LOGO}
          </a>
          <nav className="flex items-center gap-4 text-sm font-medium">
            <a href={sitePath("/")} className={page === "check-in" ? "border-b-2 border-tile text-ink" : "text-muted"}>Check-In</a>
            <span className="hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
            <a href={sitePath("/pre-arrival")} className={page === "pre-arrival" ? "border-b-2 border-tile text-ink" : "text-muted"}>Pre-Arrival</a>
            <span className="hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
            <a href={sitePath("/workcation")} className={page === "workcation" ? "border-b-2 border-tile text-ink" : "text-muted"}>Workcation</a>
            <span className="hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
            <a href={sitePath("/duty-free")} className={page === "duty-free" ? "border-b-2 border-tile text-ink" : "text-muted"}>Duty Free</a>
          </nav>
        </div>
        <nav className="hidden items-center gap-5 text-xs font-medium tracking-widest text-ink uppercase transition-opacity duration-150 sm:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-tile">{label}</a>
          ))}
        </nav>
      </div>
      <div className="flex gap-4 overflow-x-auto border-t border-line px-5 py-2 text-xs font-medium tracking-widest text-ink uppercase sm:hidden">
        {links.map(([href, label]) => (
          <a key={href} href={href} className="shrink-0 hover:text-tile">{label}</a>
        ))}
      </div>
    </header>
  );
}

export function SiteFooter({
  checkinsUpdatedAt,
  photoCredits,
}: {
  checkinsUpdatedAt: string;
  photoCredits: string;
}) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-5 py-10">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 shrink-0">{NEW_LOGO}</div>
          <div>
            <p className="font-serif text-xl text-ink">OPO</p>
            <p className="mt-1 max-w-md text-sm text-muted">
              An automated guide to Porto's startup scene: who's in town, what's on, and what's worth bringing home. Kept current by one Grok bot.
            </p>
          </div>
        </div>
        <nav className="flex gap-4 text-sm">
          <a href={sitePath("/")} className="text-tile hover:underline">Check-In</a>
          <a href={sitePath("/pre-arrival")} className="text-tile hover:underline">Pre-Arrival</a>
          <a href={sitePath("/workcation")} className="text-tile hover:underline">Workcation</a>
          <a href={sitePath("/duty-free")} className="text-tile hover:underline">Duty Free</a>
          <a href={sitePath("/about")} className="text-tile hover:underline">About</a>
        </nav>
        <div className="border-t border-line pt-4">
          <p className="max-w-md text-sm text-ink">
            The bot adds check-ins and events. It does not clear the list. A check-in stays in town for three days.
            An event stays while it is inside the next fourteen days.
          </p>
          <dl className="mt-4 text-xs text-muted">
            <div className="tabular-nums">
              Check-ins updated {lisbonStamp(checkinsUpdatedAt)} Lisbon time · Code updated {lisbonStamp(CODE_UPDATED_AT)}
              {scanDelayed(checkinsUpdatedAt) ? <span className="ml-2 text-amber-600">Scan delayed</span> : null}
            </div>
          </dl>
          <p className="mt-3 max-w-md text-xs text-faint">
            Photographs: {photoCredits}
          </p>
        </div>
        <a href="#top" className="inline-flex h-11 items-center text-sm font-medium text-tile">
          Back to the top
        </a>
      </div>
    </footer>
  );
}

export function Eyebrow({ icon, children }: { icon: ReactNode; children: string }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-tile uppercase">
      {icon}
      {children}
    </p>
  );
}

function lisbonStamp(iso: string) {
  try {
    return new Date(iso).toLocaleString("en-GB", {
      timeZone: "Europe/Lisbon",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso.slice(0, 16);
  }
}

function scanDelayed(iso: string): boolean {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return false;
  return Date.now() - then > 36 * 60 * 60 * 1000;
}
