import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-ash/20 bg-smoke text-paper">
      <div className="mx-auto max-w-content px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold">
              Ember <span className="text-copper">&amp;</span> Ash
            </p>
            <p className="mt-3 max-w-xs text-sm text-ash">
              A small-batch roastery in Portland, Maine. We roast in short
              runs, log every batch, and taste before we sell.
            </p>
          </div>
          <div>
            <p className="eyebrow text-copper">Roastery</p>
            <address className="mt-3 not-italic text-sm leading-relaxed text-ash">
              214 Harbor Street
              <br />
              Portland, ME 04101
              <br />
              Tue&ndash;Sun, 8am&ndash;4pm
            </address>
          </div>
          <div>
            <p className="eyebrow text-copper">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-ash">
              <li>
                <a
                  className="hover:text-ember"
                  href="mailto:hello@emberandash.coffee"
                >
                  hello@emberandash.coffee
                </a>
              </li>
              <li>
                <a className="hover:text-ember" href="tel:+12075550142">
                  (207) 555-0142
                </a>
              </li>
              <li>
                <Link className="hover:text-ember" href="/contact">
                  Wholesale &amp; visits
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-12 text-xs text-ash/70">
          &copy; {new Date().getFullYear()} Ember &amp; Ash Coffee Roasters.
        </p>
      </div>
    </footer>
  );
}
