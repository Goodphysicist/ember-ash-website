import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-smoke text-paper">
      <div className="mx-auto flex max-w-content flex-col items-start px-6 py-32">
        <p className="eyebrow text-copper">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold">
          This batch didn&rsquo;t make it to the shelf.
        </h1>
        <p className="mt-4 text-ash">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-8 rounded-full bg-copper px-6 py-3 text-sm font-semibold text-smoke hover:bg-ember"
        >
          Back to the roastery
        </Link>
      </div>
    </section>
  );
}
