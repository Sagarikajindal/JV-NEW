import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="card-surface p-10 text-center">
          <h1 className="text-3xl font-semibold text-brand-ink">Page not found</h1>
          <p className="mt-3 text-brand-ink/70">
            This item may not be published yet.
          </p>
          <Link href="/" className="gold-button mt-6">
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}
