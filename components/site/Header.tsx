import Link from "next/link";

const nav = [
  { href: "/", label: "Home" },
  { href: "/shop/sarees", label: "Sarees" },
  { href: "/shop/lehengas", label: "Lehengas" },
  { href: "/admin", label: "Admin" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-brand-bg/95 backdrop-blur">
      <div className="container-shell flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-[0.18em] text-brand-ink">
          JINDAL VASTRAKALA
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-brand-ink/80 hover:text-brand-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
