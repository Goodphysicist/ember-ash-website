import type { Coffee } from "@/lib/coffees";

export default function CoffeeCard({ coffee }: { coffee: Coffee }) {
  return (
    <article className="flex flex-col justify-between rounded-sm border border-ink/10 bg-paper2 p-6 transition-transform hover:-translate-y-1">
      <div>
        <h3 className="font-display text-2xl font-semibold text-ink">
          {coffee.name}
        </h3>
        <p className="mt-1 text-sm text-ink/70">{coffee.notes}</p>
      </div>
      <dl className="mt-6 space-y-1.5 font-mono text-xs text-ink/60">
        <div className="flex justify-between border-b border-ink/10 py-1">
          <dt>Origin</dt>
          <dd>{coffee.origin}</dd>
        </div>
        <div className="flex justify-between border-b border-ink/10 py-1">
          <dt>Altitude</dt>
          <dd>{coffee.altitude}</dd>
        </div>
        <div className="flex justify-between border-b border-ink/10 py-1">
          <dt>Process</dt>
          <dd>{coffee.process}</dd>
        </div>
        <div className="flex justify-between py-1">
          <dt>Roast</dt>
          <dd>{coffee.roastLevel}</dd>
        </div>
      </dl>
      <p className="mt-5 font-semibold text-copper">{coffee.price}</p>
    </article>
  );
}
