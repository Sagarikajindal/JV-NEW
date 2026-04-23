import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import { categoryLabel, formatEUR, formatINR, shopPathForCategory } from "@/lib/utils";

type PageProps = {
  params: {
    slug: string;
  };
};

export default async function ProductPage({ params }: PageProps) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  const productLink = siteUrl ? `${siteUrl}/products/${product.slug}` : product.slug;
  const whatsappText = encodeURIComponent(
    `Hi, I want this product: ${product.name} - ${productLink}`
  );

  return (
    <section className="section-space">
      <div className="container-shell grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {product.images.length ? (
            product.images.map((image) => (
              <div key={image.publicId} className="card-surface relative aspect-[4/5] overflow-hidden">
                <Image
                  src={image.url}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            ))
          ) : (
            <div className="card-surface flex aspect-[4/5] items-center justify-center text-brand-ink/50">
              No image uploaded yet
            </div>
          )}
        </div>

        <div className="card-surface p-8">
          <div className="flex flex-wrap gap-2">
            <span className="badge">{categoryLabel(product.category)}</span>
            {product.featured ? <span className="badge">Featured</span> : null}
            {product.new_arrival ? <span className="badge">New Arrival</span> : null}
          </div>

          <h1 className="mt-4 text-4xl font-semibold text-brand-ink">
            {product.name}
          </h1>

          <p className="mt-3 text-lg text-brand-ink/70">
            {product.short_description}
          </p>

          <div className="mt-6 flex items-end gap-6">
            <div>
              <p className="text-2xl font-semibold text-brand-ink">
                {formatINR(product.price_inr)}
              </p>
              <p className="text-sm text-brand-ink/60">{formatEUR(product.price_eur)}</p>
            </div>
            <div className="badge">Stock: {product.stock}</div>
          </div>

          <div className="mt-8 space-y-5">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold">
                Description
              </h2>
              <p className="mt-2 whitespace-pre-line text-brand-ink/75">
                {product.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold">
                  Fabric
                </h3>
                <p className="mt-2 text-brand-ink/75">{product.fabric}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold">
                  Care
                </h3>
                <p className="mt-2 text-brand-ink/75">{product.care}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold">
                  Colors
                </h3>
                <p className="mt-2 text-brand-ink/75">{product.colors.join(", ") || "—"}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold">
                  Occasion
                </h3>
                <p className="mt-2 text-brand-ink/75">{product.occasion.join(", ") || "—"}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {whatsappNumber ? (
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="gold-button"
              >
                Enquire on WhatsApp
              </a>
            ) : null}

            <Link href={shopPathForCategory(product.category)} className="secondary-button">
              Back to collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
