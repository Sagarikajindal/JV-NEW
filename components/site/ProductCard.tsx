import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { categoryLabel, formatEUR, formatINR } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0]?.url ?? "/placeholder-product.svg";

  return (
    <article className="card-surface overflow-hidden">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] bg-brand-sand/40">
          <Image
            src={image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      </Link>

      <div className="space-y-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge">{categoryLabel(product.category)}</span>
          {product.featured ? <span className="badge">Featured</span> : null}
          {product.new_arrival ? <span className="badge">New</span> : null}
        </div>

        <div>
          <h3 className="text-lg font-semibold text-brand-ink">{product.name}</h3>
          <p className="mt-1 text-sm text-brand-ink/70">{product.short_description}</p>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-base font-semibold text-brand-ink">
              {formatINR(product.price_inr)}
            </p>
            <p className="text-sm text-brand-ink/60">{formatEUR(product.price_eur)}</p>
          </div>

          <Link href={`/products/${product.slug}`} className="secondary-button">
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
