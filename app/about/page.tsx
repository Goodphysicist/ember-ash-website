import type { Metadata } from "next";
import RoastCurve from "@/components/RoastCurve";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind Ember & Ash Coffee Roasters: how a kitchen-counter sample roaster became a Portland, Maine roastery built on small batches.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-smoke text-paper">
        <div className="mx-auto max-w-content px-6 py-20 md:py-28">
          <p className="eyebrow text-copper">About the roastery</p>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            Small batches aren&rsquo;t a marketing line here.
          </h1>
        </div>
      </section>

      <section className="bg-paper text-ink">
        <div className="mx-auto grid max-w-content gap-12 px-6 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
          <div className="space-y-6 text-ink/80">
            <p>
              Ember &amp; Ash opened in 2016 as a two-kilo drum roaster
              running out of a shared kitchen space on Munjoy Hill. The
              founder, a former line cook, had one rule: never bag a coffee
              she wouldn&rsquo;t drink black the next morning.
            </p>
            <p>
              That rule is still the whole business model. We roast in runs
              small enough for one taster to cup every batch before it goes
              on the shelf. When a lot doesn&rsquo;t hold up, it doesn&rsquo;t
              get sold under our name &mdash; it goes into staff cold brew
              instead.
            </p>
            <p>
              We moved to the current Harbor Street space in 2019, added a
              six-seat pour-over bar in 2021, and started publishing our
              roast logs &mdash; charge temperature, development time, batch
              weight &mdash; on a chalkboard by the register. If you ask, we
              will absolutely talk your ear off about drum speed.
            </p>
            <p>
              Today it&rsquo;s a crew of five: two roasters, two people on
              the bar, and one person who handles sourcing and somehow also
              does the books.
            </p>
          </div>
          <div className="space-y-6">
            <RoastCurve className="w-full" stroke="#B5652D" animate={false} />
            <dl className="space-y-3 border-t border-ink/10 pt-6 font-mono text-sm text-ink/70">
              <div className="flex justify-between">
                <dt>Founded</dt>
                <dd>2016</dd>
              </div>
              <div className="flex justify-between">
                <dt>Current roaster</dt>
                <dd>12kg drum, gas-fired</dd>
              </div>
              <div className="flex justify-between">
                <dt>Avg. batch size</dt>
                <dd>8kg</dd>
              </div>
              <div className="flex justify-between">
                <dt>Sourcing model</dt>
                <dd>Direct trade + vetted importers</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
