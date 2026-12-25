import { Gift, MapPin, ShoppingBag, Sparkles, Utensils } from "lucide-react";
import type { ReactNode } from "react";
import { TASTE, TAKE_HOME, type TasteItem, type TakeHomeItem } from "@/data/duty-free";
import { CODE_UPDATED_AT } from "@/data/site";
import { asset, sitePath } from "@/lib/base";
import { checkedStamp } from "@/lib/format";
import { SiteFooter, SiteHeader, Eyebrow } from "./layout";

const btn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-colors";

const PHOTO_CREDITS =
  "Tawny Port bottle by Timeless Wines. Claus Porto soaps by Amazon. Arcádia chocolates by Salt of Portugal. Gaia cellars riverside by Dale Cruse, Wikimedia Commons. Other product photos from public sources.";

export function DutyFreePage() {
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader page="duty-free" />
      <main>
        <section className="relative overflow-hidden text-paper">
          <img
            src={asset("/duty-free/gaia-cellar.jpg")}
            alt="Port wine cellars along the Douro in Vila Nova de Gaia"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="hero-scrim absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-5xl px-5 py-16 sm:py-24">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-glaze uppercase">
              <ShoppingBag className="size-3.5" aria-hidden="true" />
              Duty Free
            </p>
            <h1 className="mt-4 max-w-xl font-serif text-5xl leading-none">Taste it here. Take it home.</h1>
            <p className="mt-5 max-w-md text-base text-glaze">
              The Portuguese things worth your time and your suitcase space: what to eat and drink while you're in Porto, and what to bring back for the people at home.
            </p>
            <DutyFreeReceipt />
            <ul className="mt-12 grid max-w-2xl gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <Utensils className="size-4 text-paper" aria-hidden="true" />
                  Taste
                </p>
                <p className="mt-1 text-glaze">What to eat and drink here.</p>
              </li>
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <Gift className="size-4 text-paper" aria-hidden="true" />
                  Take home
                </p>
                <p className="mt-1 text-glaze">Gifts worth packing.</p>
              </li>
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <MapPin className="size-4 text-paper" aria-hidden="true" />
                  Local insights
                </p>
                <p className="mt-1 text-glaze">Small, useful finds.</p>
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

        <section id="taste" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<Utensils className="size-3.5" aria-hidden="true" />}>Taste</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Eat and drink here.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              The things Porto does best, and that never taste quite the same anywhere else. Most of them are easy on the budget, too.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TASTE.map((item) => (
                <TasteCard key={item.name} item={item} />
              ))}
            </ul>
          </div>
        </section>

        <section id="take-home" className="scroll-mt-20 border-t border-line bg-card">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<Gift className="size-3.5" aria-hidden="true" />}>Take Home</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Gifts worth packing.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Portuguese brands with real history that travel well. Good for family, friends and the team back home.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TAKE_HOME.map((item) => (
                <TakeHomeCard key={item.name} item={item} />
              ))}
            </ul>
          </div>
        </section>

        <section id="local-insights" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<MapPin className="size-3.5" aria-hidden="true" />}>Local Insights</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Local insights.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Small, useful finds that make any stay in Porto easier, picked by people who live here.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <InsightCard
                name="Mr. Pizza"
                oneLiner="The best, most yummy pizza in town."
                type="Food"
                where="Near the centre"
                mapUrl="https://www.google.com/maps/place/Mr.+Pizza/@41.1492,-8.6105,17z"
                photo="/mr-pizza.png"
                lastVerified="2026-12"
                curation="picked"
              />
              <InsightCard
                name="Casa China"
                oneLiner="A place where you find everything from Temu."
                type="Store"
                where="Near the centre"
                mapUrl="https://www.google.com/maps/place/Casa+China/@41.1226133,-8.607558"
                photo="/casa-china.png"
                lastVerified="2026-12"
                curation="picked"
              />
              <InsightCard
                name="Pingo Doce"
                oneLiner="The highest quality yum for little bucks, throughout the city."
                type="Supermarket"
                where="Everywhere in Porto"
                mapUrl="https://www.google.com/maps/search/?api=1&query=Pingo+Doce+Porto"
                photo="/duty-free/pingo-doce-store.jpg"
                lastVerified="2026-12"
                curation="picked"
                sticker="Their\ncones"
              />
            </ul>
          </div>
        </section>

        <section className="border-t border-line bg-card">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-4 px-5 py-16 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md font-serif text-2xl text-ink">Coming back? Start with Pre-Arrival.</p>
            <a href={sitePath("/pre-arrival")} className={`${btn} bg-tile !font-extrabold text-paper hover:bg-tile-deep`}>
              Go to Pre-Arrival →
            </a>
          </div>
        </section>
      </main>
      <SiteFooter
        checkinsUpdatedAt={CODE_UPDATED_AT}
        photoCredits={PHOTO_CREDITS}
      />
    </div>
  );
}

function DutyFreeReceipt() {
  return (
    <div className="mt-10 flex max-w-xl flex-col overflow-hidden rounded-2xl shadow-lg sm:flex-row">
      <div className="relative flex-[7] bg-[#F5F0E6] px-5 py-4 text-ink">
        <div className="flex items-center justify-between text-[10px] tracking-widest text-muted uppercase">
          <span>Duty Free Receipt</span>
          <span>OPO</span>
        </div>
        <ul className="mt-3 divide-y divide-line">
          <ReceiptRow n="01" label="Taste here" count={TASTE.length} href="#taste" />
          <ReceiptRow n="02" label="Take home" count={TAKE_HOME.length} href="#take-home" />
          <ReceiptRow n="03" label="Local insights" count={3} href="#local-insights" />
        </ul>
      </div>
      <a
        href="#taste"
        className="group relative flex flex-[3] flex-col items-center justify-center bg-tile px-4 py-5 text-center text-paper transition-transform hover:translate-x-0.5 hover:-translate-y-0.5 sm:border-l sm:border-dashed sm:border-paper/40"
      >
        <span className="text-[10px] tracking-widest uppercase">Gate</span>
        <span className="mt-1 font-serif text-lg leading-tight">Start here ↓</span>
      </a>
    </div>
  );
}

function ReceiptRow({ n, label, count, href }: { n: string; label: string; count: number; href: string }) {
  return (
    <li>
      <a href={href} className="group flex items-center gap-3 py-2.5">
        <span className="font-serif text-sm tabular-nums text-faint">{n}</span>
        <span className="text-sm">{label}</span>
        <span className="flex-1 border-b border-dotted border-line" aria-hidden="true" />
        <span className="text-xs text-muted tabular-nums">{count}</span>
      </a>
    </li>
  );
}

function TasteCard({ item }: { item: TasteItem }) {
  return (
    <li className="surface overflow-hidden rounded-2xl">
      <div className="aspect-[16/9] bg-card">
        {item.photo ? <img src={asset(item.photo)} alt="" className="h-full w-full object-cover" /> : null}
      </div>
      <div className="p-5">
        <p className="font-serif text-xl text-ink">{item.name}</p>
        {item.curation === "bot" ? <p className="mt-1 text-[10px] text-muted">Found by bot</p> : null}
        <p className="mt-1 text-sm text-muted">{item.oneLiner}</p>
        <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <Field label="Type" value={item.type} />
          <Field label="Where to try" value={item.whereToTry} />
        </dl>
        <p className="mt-2 text-[10px] text-faint">{checkedStamp(item.lastVerified)}</p>
        <a href={item.mapUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-tile hover:underline">
          Map
        </a>
      </div>
    </li>
  );
}

function TakeHomeCard({ item }: { item: TakeHomeItem }) {
  return (
    <li className="surface overflow-hidden rounded-2xl">
      <div className="aspect-[16/9] bg-card">
        {item.photo ? <img src={asset(item.photo)} alt="" className="h-full w-full object-cover" /> : null}
      </div>
      <div className="p-5">
        <p className="font-serif text-xl text-ink">{item.name}</p>
        {item.curation === "bot" ? <p className="mt-1 text-[10px] text-muted">Found by bot</p> : null}
        <p className="mt-1 text-sm text-muted">{item.oneLiner}</p>
        <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <Field label="Since" value={item.since} />
          <Field label="Where to buy" value={item.whereToBuy} />
          <Field label="Packing" value={item.packing} />
        </dl>
        <p className="mt-2 text-[10px] text-faint">{checkedStamp(item.lastVerified)}</p>
        <a href={item.mapUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-tile hover:underline">
          Map
        </a>
      </div>
    </li>
  );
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

function InsightCard({
  name,
  oneLiner,
  type,
  where,
  mapUrl,
  photo,
  lastVerified,
  curation,
  sticker,
}: {
  name: string;
  oneLiner: string;
  type: string;
  where: string;
  mapUrl: string;
  photo: string;
  lastVerified: string;
  curation?: "picked" | "bot";
  sticker?: string;
}) {
  return (
    <li className="surface relative overflow-hidden rounded-2xl">
      <div className="relative aspect-[16/9] bg-card">
        {photo ? <img src={asset(photo)} alt={`${name} in Porto`} className="h-full w-full object-cover" /> : null}
        {sticker ? (
          <span className="absolute top-3 left-3 grid size-14 -rotate-8 place-items-center rounded-full border-2 border-tile bg-paper/95 text-center font-mono text-[8px] leading-tight tracking-wider text-tile uppercase whitespace-pre-line shadow-sm">
            {sticker}
          </span>
        ) : null}
      </div>
      {curation === "picked" ? (
        <span className="absolute top-3 right-3 grid size-11 -rotate-8 place-items-center rounded-full border-2 border-tile bg-paper/90 text-center font-mono text-[8px] leading-tight tracking-wider text-tile uppercase">
          PICKED<br />· OPO
        </span>
      ) : curation === "bot" ? (
        <span className="absolute top-3 right-3 text-[10px] text-muted">Found by bot</span>
      ) : null}
      <div className="p-5">
        <p className="font-serif text-xl text-ink">{name}</p>
        <p className="mt-1 text-sm text-muted">{oneLiner}</p>
        <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <Field label="Type" value={type} />
          <Field label="Where" value={where} />
        </dl>
        <p className="mt-2 text-[10px] text-faint">{checkedStamp(lastVerified)}</p>
        <a href={mapUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-tile hover:underline">
          Map
        </a>
      </div>
    </li>
  );
}
