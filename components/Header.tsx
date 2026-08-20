import Link from "next/link";

const links = [
  { href: "/#coffees", label: "Coffees" },
  { href: "/#process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Visit" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ash/20 bg-smoke/95 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-tight text-paper"
        >
          Ember <span className="text-copper">&amp;</span> Ash
        </Link>
        <nav aria-label="Primary" className="hidden gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="eyebrow text-ash transition-colors hover:text-ember"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="rounded-full border border-copper px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-copper md:hidden"
        >
          Visit
        </Link>
      </div>
    </header>
  );
}
