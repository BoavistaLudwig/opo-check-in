import { Info } from "lucide-react";
import { CODE_UPDATED_AT } from "@/data/site";
import { SiteFooter, SiteHeader, Eyebrow } from "./layout";

export function AboutPage() {
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader page="about" />
      <main>
        <section className="mx-auto w-full max-w-5xl px-5 py-16">
          <Eyebrow icon={<Info className="size-3.5" aria-hidden="true" />}>About</Eyebrow>
          <h1 className="mt-2 max-w-lg font-serif text-4xl text-ink sm:text-5xl">How OPO works.</h1>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <h2 className="font-serif text-2xl text-ink">How it works</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Every morning at 09:00 Lisbon time, a Grok bot reads public posts on X from startup people who say they're in Porto and adds them to the Arrivals board. It also finds events, organizers, venues and places. Entries the bot adds are marked 'Found by bot'. Entries checked in person carry the 'Picked · OPO' stamp.
            </p>
          </div>
        </section>

        <section className="border-t border-line bg-card">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <h2 className="font-serif text-2xl text-ink">Corrections and removal</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Something wrong, or want your post removed from the board? Message OPO on X and it will be fixed quickly. OPO only uses public posts.
            </p>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto w-full max-w-5xl px-5 py-16">
            <h2 className="font-serif text-2xl text-ink">Partners</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              OPO has no paid placements. If that changes, partner entries will be clearly marked.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter
        checkinsUpdatedAt={CODE_UPDATED_AT}
        photoCredits="Ribeira by bvi4092, CC BY 2.0."
      />
    </div>
  );
}
