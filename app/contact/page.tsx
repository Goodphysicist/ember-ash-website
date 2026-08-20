import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visit & Contact",
  description:
    "Visit Ember & Ash Coffee Roasters at 214 Harbor Street, Portland, Maine, or reach us for wholesale and event inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-content px-6 py-20 md:py-28">
        <p className="eyebrow text-copper">Visit &amp; contact</p>
        <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
          Come taste this week&rsquo;s log.
        </h1>

        <div className="mt-14 grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold">Roastery &amp; bar</h2>
            <address className="mt-3 not-italic leading-relaxed text-ink/70">
              214 Harbor Street
              <br />
              Portland, ME 04101
            </address>
            <dl className="mt-6 space-y-2 text-sm text-ink/70">
              <div className="flex gap-2">
                <dt className="font-semibold text-ink">Hours:</dt>
                <dd>Tue&ndash;Sun, 8am&ndash;4pm. Closed Mondays.</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold text-ink">Phone:</dt>
                <dd>
                  <a className="hover:text-copper" href="tel:+12075550142">
                    (207) 555-0142
                  </a>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold text-ink">Email:</dt>
                <dd>
                  <a
                    className="hover:text-copper"
                    href="mailto:hello@emberandash.coffee"
                  >
                    hello@emberandash.coffee
                  </a>
                </dd>
              </div>
            </dl>
            <p className="mt-8 text-sm text-ink/60">
              Wholesale accounts and event pours: email
              <a
                className="ml-1 text-copper hover:underline"
                href="mailto:wholesale@emberandash.coffee"
              >
                wholesale@emberandash.coffee
              </a>
              .
            </p>
          </div>

          <form
            className="space-y-5 rounded-sm border border-ink/10 bg-paper2 p-6"
            action="https://formspree.io/f/your-form-id"
            method="POST"
          >
            <div>
              <label htmlFor="name" className="text-sm font-semibold text-ink">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="mt-1 w-full rounded-sm border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-copper focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-semibold text-ink">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-1 w-full rounded-sm border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-copper focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="text-sm font-semibold text-ink"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="mt-1 w-full rounded-sm border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-copper focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-copper px-6 py-3 text-sm font-semibold text-smoke transition-colors hover:bg-ember"
            >
              Send message
            </button>
            <p className="text-xs text-ink/50">
              This form posts to Formspree &mdash; swap the action URL for
              your own endpoint before launch.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
