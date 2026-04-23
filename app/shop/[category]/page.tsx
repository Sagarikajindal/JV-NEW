import { notFound } from "next/navigation";
import { ProductCard } from "@/components/site/ProductCard";
import { getPublishedProducts } from "@/lib/products";

type PageProps = {
  params: {
    category: string;
  };
};

function resolveCategory(category: string) {
  if (category === "sarees") return "saree";
  if (category === "lehengas") return "lehenga";
  return null;
}

export default async function CategoryPage({ params }: PageProps) {
  const category = resolveCategory(params.category);
  if (!category) notFound();

  const products = await getPublishedProducts(category);
  const title = category === "lehenga" ? "Lehengas" : "Sarees";

  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-gold">
            Collection
          </p>
          <h1 className="mt-2 text-4xl font-semibold text-brand-ink">{title}</h1>
          <p className="mt-3 max-w-2xl text-brand-ink/70">
            This page is powered directly by Supabase. Only published products
            appear here.
          </p>
        </div>

        {products.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="card-surface p-8 text-brand-ink/70">
            No published {title.toLowerCase()} yet. Add them in the admin panel.
          </div>
        )}
      </div>
    </section>
  );
}
