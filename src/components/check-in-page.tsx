import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Bot, CalendarDays, Coffee, Compass, History, MapPin, Pizza, Plane, Rocket, Store, Twitter } from "lucide-react";
import type { ReactNode } from "react";
import type { Board, CheckIn } from "@/data/checkins";
import { eventWhen, type CityEvent } from "@/data/events";
import { CODE_UPDATED_AT } from "@/data/site";
import { asset, sitePath } from "@/lib/base";
import { WORLD } from "@/data/world";
import { summarize } from "@/data/analytics";
import { SiteFooter, SiteHeader } from "./layout";

const btn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-colors";

const HEROES = [
  { src: "/porto-old-town.jpg", alt: "Ribeira waterfront at sunset in Porto" },
  { src: "/sao-joao.jpg", alt: "São João festival in Porto: people with plastic hammers in front of the Dom Luís I bridge" },
  { src: "/parque-cidade.jpg", alt: "Parque da Cidade, Porto’s large urban park with lake and green spaces" },
];

export function CheckInPage({ board }: { board: Board }) {
  const [hero, setHero] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => setHero((current) => (current + 1) % HEROES.length), 7000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader page="check-in" />

      <main>
        <section className="relative overflow-hidden text-paper">
          {HEROES.map((shot, index) => (
            <img
              key={shot.src}
              src={asset(shot.src)}
              alt={index === hero ? shot.alt : ""}
              aria-hidden={index === hero ? undefined : true}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                index === hero ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="hero-scrim absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-5xl px-5 py-16 sm:py-24">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-glaze uppercase">
              <Plane className="size-3.5" aria-hidden="true" />
              Startup check-in
            </p>
            <h1 className="mt-4 max-w-xl font-serif text-5xl leading-none">
              Who's in Porto.
            </h1>
            <p className="mt-5 max-w-md text-base text-glaze">
              Founders, entrepreneurs, startup employees, investors. Post that you’re in Porto on X, for work or not,
              and you are checked in.
            </p>
            <BoardingPass count={board.now.length} />
            <ul className="mt-12 grid max-w-2xl gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <Twitter className="size-4 text-paper" aria-hidden="true" />
                  Signals from X
                </p>
                <p className="mt-1 text-glaze">Every check-in is a public post.</p>
              </li>
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <MapPin className="size-4 text-paper" aria-hidden="true" />
                  Porto, Portugal
                </p>
                <p className="mt-1 text-glaze">Only people in town right now.</p>
              </li>
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <Rocket className="size-4 text-paper" aria-hidden="true" />
                  Startup people
                </p>
                <p className="mt-1 text-glaze">Founders, investors and builders.</p>
              </li>
              <li>
                <p className="flex items-center gap-2 font-serif text-base text-paper">
                  <Bot className="size-4 text-paper" aria-hidden="true" />
                  Fully automated
                </p>
                <p className="mt-1 text-glaze">Grok bot scans X daily at 9:00.</p>
              </li>
            </ul>
          </div>
        </section>

        <InTown board={board} />

        <Events events={board.events} />

        <section id="history" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<History className="size-3.5" aria-hidden="true" />}>History</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Earlier check-ins.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              A growing list of people in the startup world who have spent time in Porto, and the public posts that put them on the board.
            </p>
            <NotableList items={board.past} />
            <AnalyticsSection items={board.past} updatedAt={board.checkinsUpdatedAt} />
          </div>
        </section>

        <section id="cafes" className="scroll-mt-20 border-t border-line bg-card">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <Eyebrow icon={<Coffee className="size-3.5" aria-hidden="true" />}>Cafés</Eyebrow>
            <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Places to work from.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Cafés where working on a laptop is welcome. Get things done outside an office, surrounded by locals, students, other entrepreneurs and families.
            </p>
            <ul className="isolate mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
              <CoffeeCard
                href="https://www.google.com/maps/place/Caf%C3%A9+Casa+da+Musica/@41.1586328,-8.6335645,703m/data=!3m2!1e3!4b1!4m6!3m5!1s0xd2465e7e3e6c11f:0x54eb9c9fd2ba9ac5!8m2!3d41.1586288!4d-8.6309842!16s%2Fg%2F11hzkf7klc?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
                n="01"
                name="Café Casa da Música"
                seats="~60 seats"
                image="/casa-musica.jpg"
              />
              <CoffeeCard
                href="https://www.google.com/maps/place/Starbucks/@41.1566858,-8.639605,2813m/data=!3m1!1e3!4m10!1m2!2m1!1sstarbucks+rotinda+da+boavista!3m6!1s0xd24650a6e3b866d:0x8a51d31ac6cc26db!8m2!3d41.156686!4d-8.629856!15sCh1zdGFyYnVja3Mgcm90dW5kYSBkYSBib2F2aXN0YSIDiAEBWh8iHXN0YXJidWNrcyByb3R1bmRhIGRhIGJvYXZpc3RhkgELY29mZmVlX3Nob3CaASNDaFpEU1VoTk1HOW5TMFZKUTBGblNVUkllVzlwUmxsUkVBReABAPoBBAgAECo!16s%2Fg%2F11h00dyhp9?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
                n="02"
                name="Starbucks Boavista"
                seats="~50 seats"
                image="/starbucks.jpg"
              />
              <CoffeeCard
                href="https://www.google.com/maps/place/Santagloria+Clerigos+-+Porto/@41.1459772,-8.6148575,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhAwExxrw5hUuvXQ-MRG4PXi!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FANWiy9TH6LKxOv8akNrd-FkXVM4yA5EixuVhhkWI68AZCFLMFGdRZHf_ltoAMr0qJQeccdWNCpE__SpM7ev8y1QEg_ihdAH6QuUJ7gScnGJ3sviTEIg7_5qwRjGdJ5Ly69klnCyChx3xrslSAPXq%3Dw203-h152-k-no!7i4825!8i3618!4m15!1m7!3m6!1s0xd24657af95ab19b:0x5d3de5e217eb719f!2sSantagloria+Clerigos+-+Porto!8m2!3d41.1460131!4d-8.6146931!16s%2Fg%2F11ss7sml56!3m6!1s0xd24657af95ab19b:0x5d3de5e217eb719f!8m2!3d41.1460131!4d-8.6146931!10e5!16s%2Fg%2F11ss7sml56?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
                n="03"
                name="Santagloria Clérigos"
                seats="~60 seats"
                image="/santagloria.jpg"
              />
              <CoffeeCard
                href="https://www.google.com/maps/place/Jeronymo+Bonjardim/@41.150504,-8.6135512,2207m/data=!3m2!1e3!5s0xd2464e4d6d04d4d:0x96db135559ecdc29!4m10!1m2!2m1!1sjeronymo+porto!3m6!1s0xd24654acda94c2d:0xebcea1a9ddf68b8d!8m2!3d41.1488605!4d-8.6082828!15sCg5qZXJvbnltbyBwb3J0byIDiAEBWhAiDmplcm9ueW1vIHBvcnRvkgEMZXNwcmVzc29fYmFymgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5UVVJ2ZUhaNVYzbFJSUkFC4AEA-gEECAAQOQ!16s%2Fg%2F11vzbkx35n?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
                n="04"
                name="Jeronymo Bonjardim"
                seats="~30 seats"
                image="/jeronymo.jpg"
              />
              <CoffeeCard
                href="https://www.norteshopping.pt/en/store/roastelier-by-nescafe-en/"
                n="05"
                name="Roastelier NorteShopping"
                seats="~40 seats"
                image="/roastelier.jpg"
              />
              <CoffeeCard
                href="https://www.google.com/maps/place/Arc%C3%A1dia+Chocolates+-+Alameda+Shop+%26+Spot/@41.1638072,-8.58865,703m/data=!3m2!1e3!5s0xd24646326b61ee5:0x1945cb124da823f4!4m10!1m2!2m1!1sAlameda+Shop+%26+Spot+coffee!3m6!1s0xd246534c3d642d3:0x6ed30ddc0eb5289c!8m2!3d41.1638072!4d-8.5838864!15sChpBbGFtZWRhIFNob3AgJiBTcG90IGNvZmZlZVocIhphbGFtZWRhIHNob3AgJiBzcG90IGNvZmZlZZIBEWNob2NvbGF0ZV9hcnRpc2FumgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5UVU4zTTJSaFUzQlJSUkFC4AEA-gEECAAQQQ!16s%2Fg%2F11g18w0g79?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
                n="06"
                name="Arcádia Alameda"
                seats="~60 seats"
                image="/arcadia-alameda.jpg"
              />
              <CoffeeCard
                href="https://www.google.com/maps/place/A+Padaria+Portuguesa+-+Trindade/@41.1512786,-8.6139104,624m/data=!3m1!1e3!4m10!1m2!2m1!1sporto+padaria+portuguesa!3m6!1s0xd2465f3ec8177b3:0x2f25f25346ab5fa3!8m2!3d41.1515951!4d-8.610542!15sChhwb3J0byBwYWRhcmlhIHBvcnR1Z3Vlc2EiA4gBAVoaIhhwb3J0byBwYWRhcmlhIHBvcnR1Z3Vlc2GSAQZiYWtlcnmaASRDaGREU1VoTk1HOW5TMFZKUTBGblNVTjBjVXhYV1hKUlJSQULgAQD6AQQIABBG!16s%2Fg%2F11l1h3t42f?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
                n="07"
                name="A Padaria Portuguesa"
                seats="~35 seats"
                image="/padaria.jpg"
              />
              <CoffeeCard
                href="https://www.google.com/maps/place/Pret+a+Manger+(Aliados)/@41.1500237,-8.6136918,703m/data=!3m2!1e3!4b1!4m6!3m5!1s0xd24650047e689e5:0xb423df98ad6e9175!8m2!3d41.1500197!4d-8.6111169"
                n="08"
                name="Pret a Manger (Aliados)"
                seats="~20 seats"
                image="/workcation/pret-aliados.jpg"
              />
              <CoffeeCard
                href="https://www.google.com/maps/search/?api=1&query=Santander%20WorkCaf%C3%A9%20Rua%20de%20J%C3%BAlio%20Dinis%20818%20Porto"
                n="09"
                name="Santander WorkCafé (Júlio Dinis)"
                seats="Mon–Fri 08:30–18:00"
                image="/santander-workcafe.jpg"
              />
            </ul>
          </div>
        </section>

      </main>

      <SiteFooter
        checkinsUpdatedAt={board.checkinsUpdatedAt}
        photoCredits="Ribeira by lumoplank, public domain. Old town by bvi4092, CC BY 2.0. Foz by Rititaneves, CC BY-SA 3.0. Matosinhos by Vitor Oliveira, CC BY-SA 2.0. Café and venue photos from public sources. Santander WorkCafé mark from Santander Portugal."
      />
    </div>
  );
}

function Sponsor({
  href,
  icon,
  name,
  note,
  image,
  empty = false,
}: {
  href: string;
  icon: ReactNode;
  name: string;
  note: string;
  image?: string;
  empty?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={`relative flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-2xl p-5 ${
          empty ? "border border-dashed border-clay bg-paper" : "surface surface-hover"
        }`}
      >
        {image ? <img src={asset(image)} alt="" className="absolute inset-0 size-full object-cover" /> : null}
        <span
          className={`relative z-10 grid size-11 place-items-center rounded-full ${empty ? "bg-clay text-paper" : "bg-tile text-paper"}`}
        >
          {icon}
        </span>
        <span
          className={`relative z-10 -mx-5 -mb-5 px-5 py-4 ${
            image ? "bg-paper/70 backdrop-blur-sm" : ""
          }`}
        >
          <span className="block font-serif text-xl text-ink">{name}</span>
          <span className="mt-1 block text-sm text-muted">{note}</span>
        </span>
      </a>
    </li>
  );
}

function CoffeeCard({
  href,
  n,
  name,
  seats,
  image,
}: {
  href: string;
  n: string;
  name: string;
  seats: string;
  image?: string;
}) {
  return (
    <li className="relative flex h-full min-h-56 w-72 shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl surface">
      {image ? <img src={asset(image)} alt="" className="absolute inset-0 size-full object-cover" /> : null}
      <span className="relative z-10 m-4 grid size-11 place-items-center rounded-full bg-tile text-paper font-serif text-lg tabular-nums">
        {n}
      </span>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={`relative z-10 -mx-0 mt-auto block px-4 py-2.5 no-underline ${image ? "bg-paper/60 backdrop-blur-sm" : ""}`}
      >
        <span className="block font-serif text-lg leading-tight text-ink underline-offset-2 hover:underline">{name}</span>
        <span className="mt-0.5 block text-sm text-muted">{seats}</span>
      </a>
    </li>
  );
}

function lisbonStamp(iso: string): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Lisbon",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZoneName: "shortOffset",
    })
      .formatToParts(new Date(iso))
      .map((part) => [part.type, part.value]),
  );
  const zone = "Lisbon time";
  return `${parts.day} ${parts.month} ${parts.year}, ${parts.hour}:${parts.minute} ${zone}`;
}

function BoardingPass({ count }: { count: number }) {
  const [dateLabel, setDateLabel] = useState("TUE 1 DEC");
  useEffect(() => {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Lisbon",
      weekday: "short",
      day: "numeric",
      month: "short",
    }).formatToParts(new Date());
    const w = (parts.find((p) => p.type === "weekday")?.value ?? "TUE").toUpperCase();
    const d = parts.find((p) => p.type === "day")?.value ?? "1";
    const m = (parts.find((p) => p.type === "month")?.value ?? "DEC").toUpperCase();
    setDateLabel(`${w} ${d} ${m}`);
  }, []);

  return (
    <div className="mt-10 flex max-w-xl flex-col overflow-hidden rounded-2xl shadow-lg sm:flex-row">
      <div className="relative flex-[7] bg-[#F5F0E6] px-5 py-4 text-ink">
        <div className="flex items-center justify-between text-[10px] tracking-widest text-muted uppercase">
          <span>Boarding pass</span>
          <span>Startup class</span>
        </div>
        <div className="mt-3 flex items-end gap-3">
          <div>
            <p className="text-[10px] tracking-widest text-faint uppercase">From</p>
            <p className="font-serif text-4xl leading-none">X</p>
          </div>
          <div className="mb-2 flex flex-1 items-center">
            <span className="h-px flex-1 border-t border-dashed border-line" />
            <Plane className="mx-1 size-3.5 text-tile" aria-hidden="true" />
            <span className="h-px flex-1 border-t border-dashed border-line" />
          </div>
          <div className="text-right">
            <p className="text-[10px] tracking-widest text-faint uppercase">To</p>
            <p className="font-serif text-4xl leading-none">OPO</p>
            <p className="mt-0.5 text-[10px] text-muted">Porto</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
          <div>
            <p className="tracking-widest text-faint uppercase">Date</p>
            <p className="mt-0.5 font-semibold tabular-nums">{dateLabel}</p>
          </div>
          <div>
            <p className="tracking-widest text-faint uppercase">Boarding</p>
            <p className="mt-0.5 font-semibold">09:00</p>
          </div>
          <div>
            <p className="tracking-widest text-faint uppercase">In town</p>
            <p className="mt-0.5 font-semibold tabular-nums">{count}</p>
          </div>
        </div>
        <span className="absolute top-0 -right-2 hidden h-4 w-4 -translate-y-1/2 rounded-full bg-black/0 sm:block" aria-hidden="true" />
      </div>
      <a
        href="#arrivals"
        className="group relative flex flex-[3] flex-col items-center justify-center bg-tile px-4 py-5 text-center text-paper transition-transform hover:translate-x-0.5 hover:-translate-y-0.5 sm:border-l sm:border-dashed sm:border-paper/40"
      >
        <span className="text-[10px] tracking-widest uppercase">Gate</span>
        <span className="mt-1 font-serif text-lg leading-tight">See who's in town ↓</span>
        <span className="mt-3 flex gap-px" aria-hidden="true">
          <span className="h-6 w-px bg-paper/50" />
          <span className="h-6 w-0.5 bg-paper/50" />
          <span className="h-6 w-px bg-paper/50" />
          <span className="h-6 w-0.5 bg-paper/50" />
          <span className="h-6 w-px bg-paper/50" />
          <span className="h-6 w-0.5 bg-paper/50" />
        </span>
      </a>
    </div>
  );
}

function InTown({ board }: { board: Board }) {
  return (
    <section id="arrivals" className="scroll-mt-20 border-t border-line bg-paper text-ink">
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:py-20">
        <div className="max-w-lg">
          <p className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-tile uppercase">
            <MapPin className="size-3.5" aria-hidden="true" />
            Arrivals
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Who’s here now.</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">Founders, investors and builders who are in Porto right now. The city is compact, so meeting up is rarely more than a short walk away.</p>
        </div>
        <ArrivalsBoard items={board.now} />
      </div>
    </section>
  );
}

function ArrivalsBoard({ items }: { items: CheckIn[] }) {
  const [clock, setClock] = useState(() => {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Lisbon",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date());
    const h = parts.find((p) => p.type === "hour")?.value ?? "00";
    const m = parts.find((p) => p.type === "minute")?.value ?? "00";
    return `${h}:${m}`;
  });
  useEffect(() => {
    const tick = () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Lisbon",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(new Date());
      const h = parts.find((p) => p.type === "hour")?.value ?? "00";
      const m = parts.find((p) => p.type === "minute")?.value ?? "00";
      setClock(`${h}:${m}`);
    };
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  const empty = items.length === 0;
  const rows = empty ? [null, null, null] : items;

  return (
    <div className="mt-10">
      <div className="overflow-hidden rounded-2xl bg-[#161514] shadow-[0_12px_30px_rgba(0,0,0,.18)]">
        <div className="flex items-center justify-between border-b border-[#2a2826] px-4 py-3 font-mono text-xs tracking-widest text-[#E8A33D]">
          <span>ARRIVALS · OPO</span>
          <span className="tabular-nums">{clock}</span>
        </div>
        <div className="hidden grid-cols-[5.5rem_5rem_1fr_6.5rem_5.5rem] gap-2 px-4 py-2 text-[10px] tracking-widest text-[#8A8478] sm:grid">
          <span>TIME</span>
          <span>FLIGHT</span>
          <span>NAME</span>
          <span>ROLE</span>
          <span>STATUS</span>
        </div>
        <div className="grid grid-cols-[5.5rem_1fr_5.5rem] gap-2 px-4 py-2 text-[10px] tracking-widest text-[#8A8478] sm:hidden">
          <span>TIME</span>
          <span>NAME</span>
          <span>STATUS</span>
        </div>
        <ul>
          {empty ? (
            <>
              <li className="border-t border-[#2a2826] px-4 py-3 font-mono text-sm tracking-widest text-[#E8A33D] animate-pulse">
                NO ARRIVALS TODAY
              </li>
              <li className="border-t border-[#2a2826] px-4 py-3">
                <FlapText text="                    " />
              </li>
              <li className="border-t border-[#2a2826] px-4 py-3">
                <FlapText text="                    " />
              </li>
            </>
          ) : (
            rows.map((item, index) => item && <ArrivalRow key={item.url} item={item} index={index} />)
          )}
        </ul>
      </div>
      {empty ? (
        <p className="mt-3 text-sm text-muted">Posted about Porto on X? You’ll show up here at 9:00.</p>
      ) : (
        <p className="mt-3 text-sm text-muted">Scanned from public X posts daily at 09:00 Lisbon time</p>
      )}
      <p className="mt-2 text-sm text-muted">
        Still planning your trip? <a href={sitePath("/pre-arrival")} className="text-tile hover:underline">Start with Pre-Arrival →</a>
      </p>
    </div>
  );
}

function ArrivalRow({ item, index }: { item: CheckIn; index: number }) {
  const statusId = item.url.match(/status\/(\d+)/)?.[1] ?? "";
  const flight = statusId ? `X ${statusId.slice(-4)}` : "X ----";
  const time = formatBoardTime(item.when);
  const role = boardRole(item.role);
  const status = "LANDED";
  return (
    <li className="border-t border-[#2a2826]">
      <a
        href={item.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${item.name}'s post on X`}
        className="group relative grid grid-cols-[5.5rem_1fr_5.5rem] items-center gap-2 px-4 py-2 transition-colors duration-150 hover:bg-[#1E1C1A] focus-visible:bg-[#1E1C1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A33D] focus-visible:ring-inset motion-reduce:transition-none sm:grid-cols-[5.5rem_5rem_1fr_6.5rem_5.5rem]"
      >
        <span
          className="pointer-events-none absolute inset-y-0 left-0 w-0.5 origin-center scale-y-0 bg-[#E8A33D] transition-transform duration-150 group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
          aria-hidden="true"
        />
        <FlapText text={time} delay={index * 0.15} />
        <span className="hidden sm:block">
          <FlapText text={flight} delay={index * 0.15 + 0.05} />
        </span>
        <FlapText text={item.name.toUpperCase().slice(0, 16)} delay={index * 0.15 + 0.1} />
        <span className="hidden sm:block">
          <FlapText text={role} delay={index * 0.15 + 0.15} />
        </span>
        <FlapText text={status} delay={index * 0.15 + 0.2} color="#7BC47F" />
        <ArrowUpRight
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#E8A33D] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </a>
    </li>
  );
}

function boardRole(role: CheckIn["role"]): string {
  if (role === "Founder") return "FOUNDER";
  if (role === "Investor") return "INVESTOR";
  if (role === "Operator") return "OPERATOR";
  return "ENGINEER";
}

function formatBoardTime(when: string): string {
  const match = when.match(/(\d{1,2})\s+([A-Za-z]+)/);
  if (!match) return when.toUpperCase().slice(0, 10);
  const day = match[1].padStart(2, "0");
  const mon = match[2].slice(0, 3).toUpperCase();
  return `${day}${mon}`;
}

const FLAP_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ";

function FlapText({ text, delay = 0, color = "#EDE6D6" }: { text: string; delay?: number; color?: string }) {
  const [shown, setShown] = useState(text);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(text);
      return;
    }
    const chars = text.split("");
    let frame = 0;
    const total = 8 + Math.floor(delay * 4);
    const id = setInterval(() => {
      frame += 1;
      if (frame >= total) {
        setShown(text);
        clearInterval(id);
        return;
      }
      setShown(chars.map(() => FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)]).join(""));
    }, 70);
    return () => clearInterval(id);
  }, [text, delay]);

  return (
    <span className="inline-flex font-mono text-sm tracking-wide">
      {shown.split("").map((ch, i) => (
        <span
          key={i}
          className="relative inline-block min-w-[0.7em] bg-[#211F1C] px-0.5 text-center transition-colors duration-150 group-hover:bg-[#2A2724] group-focus-visible:bg-[#2A2724] motion-reduce:transition-none"
          style={{ color }}
        >
          {ch === " " ? "\u00a0" : ch}
          <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[#0E0D0C]" />
        </span>
      ))}
    </span>
  );
}

function Events({ events }: { events: CityEvent[] }) {
  return (
    <section id="events" className="scroll-mt-20 border-t border-line bg-card">
      <div className="mx-auto w-full max-w-5xl px-5 py-16">
        <Eyebrow icon={<CalendarDays className="size-3.5" aria-hidden="true" />}>Events</Eyebrow>
        <h2 className="mt-2 max-w-lg font-serif text-3xl text-ink sm:text-4xl">Startup events nearby.</h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
          Meetups, talks and coworking days across Porto, Gaia and Matosinhos over the next two weeks. An easy way into the local scene.
        </p>
        {events.length === 0 ? (
          <p className="mt-8 text-sm text-ink">No events in the next 14 days.</p>
        ) : (
          <ul className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
            {events.map((event) => {
              const when = eventWhen(event.startsAt);
              return (
                <li key={event.url} className="surface flex w-72 shrink-0 snap-start flex-col gap-3 rounded-2xl p-4">
                  <div>
                    <p className="text-xs tracking-widest text-faint uppercase">{when.day}</p>
                    <p className="mt-1 font-serif text-xl leading-none text-ink">{when.time}</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-lg leading-tight text-ink">{event.name}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {event.place && event.place !== "Unknown" ? event.place : null}
                      {event.place && event.place !== "Unknown" && event.city ? " · " : null}
                      {event.city}
                      {event.price && event.price !== "Unknown" ? ` · ${event.price}` : null}
                    </p>
                    {event.note && event.note !== "Unknown" ? (
                      <p className="mt-2 text-sm leading-relaxed text-ink">{event.note}</p>
                    ) : null}
                  </div>
                  <a
                    href={event.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`${btn} bg-tile !font-extrabold text-paper hover:bg-tile-deep mt-auto self-start`}
                  >
                    The event
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

function Eyebrow({ icon, children }: { icon: ReactNode; children: string }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-tile uppercase">
      {icon}
      {children}
    </p>
  );
}

function Card({ item }: { item: CheckIn }) {
  const draft = new URLSearchParams({ text: `${item.handle} Coffee while you're in Porto?` });
  const statusId = item.url.match(/status\/(\d+)/)?.[1];
  if (statusId) draft.set("in_reply_to", statusId);

  return (
    <li className="border-b border-white/10 px-5 py-5 last:border-b-0">
      <div className="grid gap-2 sm:grid-cols-[7.5rem_1fr_9rem] sm:items-start sm:gap-4">
        <p className="text-xs font-medium tracking-widest text-[#e7c36a] uppercase">In town</p>
        <div className="min-w-0">
          <h3 className="font-serif text-2xl leading-tight">{item.name}</h3>
          <p className="mt-1 text-sm text-glaze">
            {item.role} · {item.org}
          </p>
          <p className="mt-0.5 text-sm text-white/50">{item.handle}</p>
        </div>
        <p className="font-serif text-lg tabular-nums sm:text-right">{item.when}</p>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-paper/90">“{item.quote}”</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <a
          href={`https://x.com/intent/post?${draft}`}
          target="_blank"
          rel="noreferrer"
          className={`${btn} border border-[#e7c36a] text-[#f3d98a] hover:bg-[#e7c36a] hover:text-[#0b1520]`}
        >
          <Coffee className="size-4" aria-hidden="true" />
          Ask for a coffee
        </a>
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-glaze"
        >
          The post
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </li>
  );
}

function historyHideClass(index: number, open: boolean): string | undefined {
  if (open || index < 5) return undefined;
  if (index < 10) return "hidden sm:list-item";
  if (index < 15) return "hidden lg:list-item";
  return "hidden";
}

function NotableList({ items }: { items: CheckIn[] }) {
  const [open, setOpen] = useState(false);
  if (items.length === 0) return null;
  const canFold = items.length > 5;
  const buttonHide =
    open || !canFold
      ? ""
      : items.length <= 10
        ? "sm:hidden"
        : items.length <= 15
          ? "lg:hidden"
          : "";
  return (
    <>
      <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <HistoryTile key={item.url} item={item} className={historyHideClass(index, open)} />
        ))}
      </ul>
      {canFold ? (
        <div className={`mt-6 flex justify-center ${buttonHide}`}>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className={`${btn} bg-tile !font-extrabold text-paper hover:bg-tile-deep`}
          >
            {open ? "Show less" : "Load more"}
          </button>
        </div>
      ) : null}
    </>
  );
}

function HistoryTile({ item, className }: { item: CheckIn; className?: string }) {
  return (
    <li className={className}>
      <a
        href={item.url}
        target="_blank"
        rel="noreferrer"
        title={`${item.name}, ${item.role}, ${item.when}`}
        className="surface surface-hover flex h-full flex-col gap-3 rounded-2xl p-4"
      >
        <span className="flex items-center gap-3">
          <span
            className="grid size-9 shrink-0 place-items-center rounded-full bg-tile font-serif text-sm font-extrabold text-paper"
            aria-hidden="true"
          >
            {initials(item.name)}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-sm leading-tight text-ink">{item.name}</span>
            <span className="mt-0.5 block truncate text-xs text-faint">
              {item.handle} · {item.when}
            </span>
          </span>
        </span>
        <span className="text-sm leading-relaxed text-ink">“{item.quote}”</span>
      </a>
    </li>
  );
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function periodOrder(period: string): number {
  const match = period.toLowerCase().match(/([a-z]+)\s+(\d{4})/);
  if (!match) return 0;
  const index = MONTHS.findIndex((month) => match[1].startsWith(month));
  return Number(match[2]) * 12 + (index < 0 ? 0 : index);
}

function lisbonMonthOrder(now: Date): number {
  const key = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
  }).format(now);
  const [year, month] = key.split("-").map(Number);
  return year * 12 + (month - 1);
}

function parseWhen(when: string): { order: number; day: number | null } | null {
  const full = when.trim().match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (full) {
    const index = MONTHS.findIndex((month) => full[2].toLowerCase().startsWith(month));
    if (index < 0) return null;
    return { order: Number(full[3]) * 12 + index, day: Number(full[1]) };
  }
  const month = when.trim().match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (!month) return null;
  const index = MONTHS.findIndex((name) => month[1].toLowerCase().startsWith(name));
  if (index < 0) return null;
  return { order: Number(month[2]) * 12 + index, day: null };
}

type StripMark = { key: string; name: string; when: string; order: number; day: number | null };

function lastTwelve(now: Date): { order: number; label: string; year: string; showYear: boolean }[] {
  const end = lisbonMonthOrder(now);
  const months = [];
  for (let order = end - 11; order <= end; order += 1) {
    const year = Math.floor(order / 12);
    const month = order % 12;
    months.push({
      order,
      label: MONTH_LABELS[month],
      year: `’${String(year).slice(2)}`,
      showYear: order === end - 11 || month === 0,
    });
  }
  return months;
}

function placeMarks(marks: StripMark[]): { mark: StripMark; t: number }[] {
  if (marks.length === 0) return [];
  const dated = marks.filter((mark) => mark.day != null);
  const undated = marks.filter((mark) => mark.day == null);
  const placed =
    dated.length === 0
      ? marks.map((mark, index) => ({ mark, t: (index + 0.5) / marks.length }))
      : [
          ...dated.map((mark) => ({ mark, t: ((mark.day ?? 1) - 0.5) / 31 })),
          ...undated.map((mark, index) => ({ mark, t: (index + 1) / (undated.length + 1) })),
        ];
  placed.sort((a, b) => a.t - b.t || a.mark.name.localeCompare(b.mark.name));
  const min = 0.85 / placed.length;
  for (let i = 1; i < placed.length; i += 1) {
    if (placed[i].t < placed[i - 1].t + min) placed[i].t = placed[i - 1].t + min;
  }
  const lo = placed[0].t;
  const hi = placed[placed.length - 1].t;
  if (hi > 0.96 || lo < 0.04) {
    const span = hi - lo || 1;
    for (const row of placed) row.t = 0.06 + ((row.t - lo) / span) * 0.88;
  }
  return placed;
}

const ORIGIN_ISO: Record<string, string> = {
  "United States": "us",
  "United Kingdom": "gb",
  Switzerland: "ch",
  Sweden: "se",
  Portugal: "pt",
  Poland: "pl",
  Italy: "it",
  Netherlands: "nl",
  Spain: "es",
  Germany: "de",
  Nigeria: "ng",
  Armenia: "am",
  Romania: "ro",
};

function AnalyticsSection({ items, updatedAt }: { items: CheckIn[]; updatedAt: string }) {
  const data = summarize(items);
  if (data.people < 2) return null;
  const maxJob = Math.max(...data.jobs.map((row) => row.count), 1);
  const history = [...data.periods].sort((a, b) => periodOrder(a.period) - periodOrder(b.period));
  const span = history.length ? `${history[0].period} – ${history[history.length - 1].period}` : "";
  const strip = lastTwelve(new Date());
  const stripStart = strip[0];
  const stripEnd = strip[strip.length - 1];
  const stripLabel = `${stripStart.label} ${stripStart.year} – ${stripEnd.label} ${stripEnd.year}`;
  const byMonth = new Map<number, StripMark[]>();
  for (const item of items) {
    const parsed = parseWhen(item.when);
    if (!parsed || parsed.order < stripStart.order || parsed.order > stripEnd.order) continue;
    const list = byMonth.get(parsed.order) ?? [];
    list.push({ key: item.url, name: item.name, when: item.when, order: parsed.order, day: parsed.day });
    byMonth.set(parsed.order, list);
  }
  const stripCount = [...byMonth.values()].reduce((sum, list) => sum + list.length, 0);
  const withOrigin = data.origins.reduce((sum, row) => sum + row.count, 0);
  return (
    <div id="stats" className="mt-12 border-t border-line pt-10">
      <p className="text-xs font-medium tracking-widest text-tile uppercase">Stats</p>
      <h3 className="mt-2 font-serif text-2xl text-ink">Who checks in.</h3>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
        Who comes to Porto, when, and from where. With direct flights from across Europe, it's an easy trip to make.
      </p>
      <div className="mt-8 space-y-10">
        <div>
          <TileHead label="Job titles" meta={scope(data.people, "people", span)} />
          <div className="mt-3 flex min-h-36 flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-2xl bg-card px-6 py-8">
            {data.jobs.map((row, index) => {
              const weight = row.count / maxJob;
              return (
                <span
                  key={row.job}
                  className="font-serif leading-none text-ink"
                  style={{
                    fontSize: `${1 + weight * 2.6}rem`,
                    fontWeight: 800,
                    opacity: 0.4 + weight * 0.6,
                    transform: `rotate(${index === 0 ? 0 : index % 2 === 0 ? -7 : 6}deg)`,
                  }}
                  title={`${row.job} · ${row.count}`}
                >
                  {row.job}
                </span>
              );
            })}
          </div>
        </div>
        <div>
          <TileHead label="Check-in month" meta={scope(stripCount, "check-ins", stripLabel)} />
          <div className="mt-3 rounded-2xl bg-card px-4 py-5 sm:px-6">
            <div className="grid grid-cols-12 gap-1 border-b border-line">
              {strip.map((month) => {
                const marks = placeMarks(byMonth.get(month.order) ?? []);
                const tick = marks.length > 10 ? 2 : marks.length > 4 ? 3 : 6;
                return (
                  <div key={month.order} className="relative h-10" title={`${month.label} ${month.year} · ${marks.length}`}>
                    {marks.map(({ mark, t }) => (
                      <span
                        key={mark.key}
                        className="absolute bottom-0 -translate-x-1/2 rounded-[1px] bg-tile"
                        style={{ left: `${t * 100}%`, width: tick, height: "1.65rem" }}
                        title={`${mark.name} · ${mark.when}`}
                      />
                    ))}
                  </div>
                );
              })}
            </div>
            <div className="mt-2 grid grid-cols-12 gap-1">
              {strip.map((month) => {
                const count = byMonth.get(month.order)?.length ?? 0;
                return (
                  <p key={month.order} className="text-center text-[10px] leading-tight text-faint sm:text-[11px]">
                    <span className="block">{month.label}</span>
                    <span className={`block tabular-nums ${month.showYear ? "" : "invisible"}`}>{month.year}</span>
                    <span className="block tabular-nums">{count}</span>
                  </p>
                );
              })}
            </div>
            <p className="mt-4 max-w-lg text-xs leading-relaxed text-muted">
              Each mark is one check-in. {stripLabel}.
            </p>
          </div>
        </div>
        <div>
          <TileHead label="Visitor origin" meta={scope(withOrigin, "with a country", earliestPeriod(history))} />
          <div className="mt-3 rounded-2xl bg-card px-4 py-4">
            <WorldMap origins={data.origins} />
          </div>
        </div>
      </div>
    </div>
  );
}

function TileHead({ label, meta }: { label: string; meta: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <p className="text-xs tracking-widest text-faint uppercase">{label}</p>
      <p className="text-right text-xs text-faint">{meta}</p>
    </div>
  );
}

function scope(count: number, unit: string, span: string): string {
  return span ? `${count} ${unit} · ${span}` : `${count} ${unit}`;
}

function earliestPeriod(periods: { period: string; count: number }[]): string {
  if (!periods.length) return "";
  const first = periods[0].period;
  return `since ${first}`;
}

function WorldMap({ origins }: { origins: { origin: string; count: number }[] }) {
  const rows = origins.map((row) => ({
    code: (ORIGIN_ISO[row.origin] ?? "").toUpperCase(),
    count: row.count,
    origin: row.origin,
  }));
  return (
    <div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted">
        {rows.map((row) => (
          <li key={row.origin} className="inline-flex items-center gap-1.5">
            <span className="grid size-6 place-items-center rounded-full bg-tile text-[9px] font-medium tracking-wide text-paper">
              {row.code || "—"}
            </span>
            <span>{row.origin}</span>
            <span className="tabular-nums text-faint">{row.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function initials(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "OP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function Point({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div>
      <p className="font-serif text-sm text-tile tabular-nums">{n}</p>
      <h2 className="mt-2 font-serif text-xl text-ink">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </div>
  );
}
