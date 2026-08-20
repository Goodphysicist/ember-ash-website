import Link from "next/link";
import RoastCurve from "@/components/RoastCurve";
import CoffeeCard from "@/components/CoffeeCard";
import { coffees } from "@/lib/coffees";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-smoke text-paper">
        <div className="mx-auto grid max-w-content gap-10 px-6 py-24 md:grid-cols-2 md:items-center md:py-32">
          <div>
            <p className="eyebrow text-copper">Portland, Maine &middot; Est. 2016</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              We roast in <em className="text-ember not-italic font-black">short runs</em>,
              on purpose.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ash">
              Every batch is logged from green bean to first crack. Small
              enough runs that we taste what we sell &mdash; not a sample
              from three months ago.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#coffees"
                className="rounded-full bg-copper px-6 py-3 text-sm font-semibold text-smoke transition-colors hover:bg-ember"
              >
                Shop this week&rsquo;s roast
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-ash px-6 py-3 text-sm font-semibold text-paper transition-colors hover:border-paper"
              >
                Visit the roastery
              </Link>
            </div>
          </div>
          <div className="relative">
            <RoastCurve className="w-full" />
            <div className="mt-2 flex justify-between font-mono text-[11px] text-ash">
              <span>CHARGE 200&deg;C</span>
              <span>TURNING POINT</span>
              <span>FIRST CRACK 205&deg;C</span>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-content px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
            <p className="eyebrow text-copper">The short version</p>
            <div className="max-w-2xl">
              <p className="font-display text-2xl font-medium leading-snug md:text-3xl">
                Ember &amp; Ash started as a 1kg sample roaster on a
                kitchen counter. It&rsquo;s a bigger drum now, but the batch
                sizes are still small enough that one person can taste every
                run before it ships.
              </p>
              <p className="mt-6 text-ink/70">
                We buy from importers who pay above Fair Trade minimums, ask
                for the farm and the processing method on every invoice, and
                drop any lot that doesn&rsquo;t cup clean. If a coffee tastes
                flat, it doesn&rsquo;t get a bag &mdash; it gets used for
                staff cold brew instead.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="bg-smoke2 text-paper">
        <div className="mx-auto max-w-content px-6 py-20 md:py-28">
          <p className="eyebrow text-copper">How a batch gets made</p>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            Green bean to cooling tray
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {[
              {
                stage: "Cup",
                detail:
                  "Every incoming lot is cupped blind against the current menu before we commit to a bag size.",
              },
              {
                stage: "Charge",
                detail:
                  "Beans go in at 200\u00b0C. We log charge temp, batch weight, and ambient humidity by hand.",
              },
              {
                stage: "Develop",
                detail:
                  "We track the curve past the turning point, easing the rate of rise toward first crack.",
              },
              {
                stage: "Rest",
                detail:
                  "Roasted coffee rests 48 hours minimum before bagging, so CO\u2082 doesn't blow out your pour-over.",
              },
            ].map((step) => (
              <div key={step.stage} className="border-t border-copper/40 pt-4">
                <p className="font-mono text-xs text-ember">{step.stage}</p>
                <p className="mt-2 text-sm leading-relaxed text-ash">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coffees */}
      <section id="coffees" className="bg-paper text-ink">
        <div className="mx-auto max-w-content px-6 py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-copper">This week&rsquo;s roast log</p>
              <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
                Three coffees, right now
              </h2>
            </div>
            <p className="max-w-xs text-sm text-ink/60">
              We keep the list short. When one sells out, we roast the next
              lot &mdash; we don&rsquo;t hold inventory.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {coffees.map((coffee) => (
              <CoffeeCard key={coffee.name} coffee={coffee} />
            ))}
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="bg-copper text-smoke">
        <div className="mx-auto flex max-w-content flex-col items-start gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold md:text-3xl">
              The bar is open Tuesday&ndash;Sunday.
            </h2>
            <p className="mt-2 text-smoke/80">
              214 Harbor Street, Portland, ME. Pour-over bar, retail bags,
              and a roast log posted daily.
            </p>
          </div>
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-full bg-smoke px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink"
          >
            Get directions
          </Link>
        </div>
      </section>
    </>
  );
}
