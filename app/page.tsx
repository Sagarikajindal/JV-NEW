import Link from "next/link";
import { ProductCard } from "@/components/site/ProductCard";
import { getFeaturedProducts, getNewArrivals } from "@/lib/products";

export default async function HomePage() {
  const [featured, arrivals] = await Promise.all([
    getFeaturedProducts(6),
    getNewArrivals(6)
  ]);

  return (
    <div>
      <section className="section-space">
        <div className="container-shell grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <div className="card-surface overflow-hidden bg-gradient-to-br from-brand-sand to-white p-8 md:p-12">
            <span className="badge">Curated from Chandni Chowk</span>
            <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight text-brand-ink md:text-6xl">
              Elegant sarees and lehengas with a seamless product workflow.
            </h1>
            <p className="mt-5 max-w-xl text-base text-brand-ink/70">
              Your storefront now reads directly from Supabase, while product
              photos flow through Cloudinary and the admin stays protected on the
              server.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop/sarees" className="gold-button">
                Shop Sarees
              </Link>
              <Link href="/shop/lehengas" className="secondary-button">
                Shop Lehengas
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="card-surface p-6">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-gold">
                Why this rebuild works
              </p>
              <ul className="mt-4 space-y-3 text-sm text-brand-ink/75">
                <li>Supabase stores products permanently</li>
                <li>Cloudinary handles product media</li>
                <li>Admin writes stay server-only</li>
                <li>Published items appear instantly on the site</li>
              </ul>
            </div>
            <div className="card-surface p-6">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-gold">
                Quick links
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/admin/login" className="secondary-button">
                  Admin login
                </Link>
                <Link href="/admin" className="gold-button">
                  Open dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space border-y border-black/5 bg-white">
        <div className="container-shell">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-gold">
                Featured pieces
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-brand-ink">
                Highlighted on the homepage
              </h2>
            </div>
            <Link href="/shop/sarees" className="secondary-button">
              Browse store
            </Link>
          </div>

          {featured.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="card-surface p-8 text-brand-ink/70">
              No featured products yet. Add a product in the admin panel and mark
              it as featured.
            </div>
          )}
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <div className="mb-8">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-gold">
              New arrivals
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-brand-ink">
              Freshly added inventory
            </h2>
          </div>

          {arrivals.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {arrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="card-surface p-8 text-brand-ink/70">
              Mark products as new arrivals to show them here.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
