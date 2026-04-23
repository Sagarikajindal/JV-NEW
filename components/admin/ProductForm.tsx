"use client";

import { useMemo, useState } from "react";
import type { Product, ProductImage, ProductInput } from "@/lib/types";
import { slugify, titleCase } from "@/lib/utils";
import { ImageUpload } from "@/components/admin/ImageUpload";

type Props = {
  initial?: Product | null;
  onCancel: () => void;
  onSaved: (product: Product) => void;
};

const OCCASIONS = [
  "bridal",
  "wedding",
  "reception",
  "festival",
  "party",
  "casual",
  "puja",
  "sangeet"
];

type FormState = {
  name: string;
  slug: string;
  category: "saree" | "lehenga";
  fabric: string;
  colors: string;
  occasion: string[];
  tags: string;
  short_description: string;
  description: string;
  care: string;
  weight: string;
  price_inr: number;
  price_eur: number;
  stock: number;
  featured: boolean;
  new_arrival: boolean;
  published: boolean;
  images: ProductImage[];
};

function fromProduct(product?: Product | null): FormState {
  return {
    name: product?.name ?? "",
    slug: product?.slug ?? "",
    category: product?.category ?? "saree",
    fabric: product?.fabric ?? "",
    colors: product?.colors.join(", ") ?? "",
    occasion: product?.occasion ?? [],
    tags: product?.tags.join(", ") ?? "",
    short_description: product?.short_description ?? "",
    description: product?.description ?? "",
    care: product?.care ?? "Dry clean only.",
    weight: product?.weight ?? "",
    price_inr: product?.price_inr ?? 0,
    price_eur: product?.price_eur ?? 0,
    stock: product?.stock ?? 1,
    featured: product?.featured ?? false,
    new_arrival: product?.new_arrival ?? false,
    published: product?.published ?? true,
    images: product?.images ?? []
  };
}

export function ProductForm({ initial, onCancel, onSaved }: Props) {
  const [form, setForm] = useState<FormState>(() => fromProduct(initial));
  const [saving, setSaving] = useState(false);

  const pageTitle = useMemo(
    () => (initial ? "Edit product" : "Add product"),
    [initial]
  );

  function patch<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function toggleOccasion(value: string) {
    patch(
      "occasion",
      form.occasion.includes(value)
        ? form.occasion.filter((item) => item !== value)
        : [...form.occasion, value]
    );
  }

  function toPayload(): ProductInput {
    return {
      name: titleCase(form.name.trim()),
      slug: slugify(form.slug || form.name),
      category: form.category,
      fabric: form.fabric.trim(),
      colors: form.colors
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      occasion: form.occasion,
      tags: form.tags
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      short_description: form.short_description.trim(),
      description: form.description.trim(),
      care: form.care.trim(),
      weight: form.weight.trim() || null,
      price_inr: Number(form.price_inr),
      price_eur: Number(form.price_eur),
      stock: Number(form.stock),
      featured: form.featured,
      new_arrival: form.new_arrival,
      published: form.published,
      images: form.images
    };
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);

    try {
      const payload = toPayload();

      const response = await fetch("/api/admin/products", {
        method: initial ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(initial ? { id: initial.id, ...payload } : payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Unable to save product");
      }

      onSaved(data.product as Product);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to save product");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="card-surface p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-brand-ink">{pageTitle}</h2>
          <p className="mt-1 text-sm text-brand-ink/70">
            Save once and the storefront updates from Supabase.
          </p>
        </div>
        <button type="button" className="secondary-button" onClick={onCancel}>
          Close
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Product name</label>
            <input
              value={form.name}
              onChange={(e) => patch("name", e.target.value)}
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Slug</label>
            <input
              value={form.slug}
              onChange={(e) => patch("slug", e.target.value)}
              placeholder="Leave blank to auto-generate"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Category</label>
            <select
              value={form.category}
              onChange={(e) =>
                patch("category", e.target.value as "saree" | "lehenga")
              }
            >
              <option value="saree">Saree</option>
              <option value="lehenga">Lehenga</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Fabric</label>
            <input
              value={form.fabric}
              onChange={(e) => patch("fabric", e.target.value)}
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Price (INR)</label>
            <input
              type="number"
              min={0}
              value={form.price_inr}
              onChange={(e) => patch("price_inr", Number(e.target.value))}
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Price (EUR)</label>
            <input
              type="number"
              min={0}
              value={form.price_eur}
              onChange={(e) => patch("price_eur", Number(e.target.value))}
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Stock</label>
            <input
              type="number"
              min={0}
              value={form.stock}
              onChange={(e) => patch("stock", Number(e.target.value))}
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Weight</label>
            <input
              value={form.weight}
              onChange={(e) => patch("weight", e.target.value)}
              placeholder="Optional"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">One-line caption</label>
          <input
            value={form.short_description}
            onChange={(e) => patch("short_description", e.target.value)}
            placeholder="Short card text"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Full description</label>
          <textarea
            rows={5}
            value={form.description}
            onChange={(e) => patch("description", e.target.value)}
            required
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Colors</label>
            <input
              value={form.colors}
              onChange={(e) => patch("colors", e.target.value)}
              placeholder="Red, rani, gold"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Tags</label>
            <input
              value={form.tags}
              onChange={(e) => patch("tags", e.target.value)}
              placeholder="bridal, zari, festive"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Care instructions</label>
          <input
            value={form.care}
            onChange={(e) => patch("care", e.target.value)}
          />
        </div>

        <div>
          <p className="mb-3 text-sm font-medium">Occasion</p>
          <div className="flex flex-wrap gap-2">
            {OCCASIONS.map((occasion) => (
              <button
                key={occasion}
                type="button"
                onClick={() => toggleOccasion(occasion)}
                className={
                  form.occasion.includes(occasion) ? "gold-button" : "secondary-button"
                }
              >
                {titleCase(occasion)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-medium">Images</p>
          <ImageUpload value={form.images} onChange={(images) => patch("images", images)} />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="flex items-center gap-3 rounded-2xl border border-brand-gold/15 bg-white px-4 py-3 text-sm">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => patch("featured", e.target.checked)}
            />
            Featured
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-brand-gold/15 bg-white px-4 py-3 text-sm">
            <input
              type="checkbox"
              checked={form.new_arrival}
              onChange={(e) => patch("new_arrival", e.target.checked)}
            />
            New arrival
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-brand-gold/15 bg-white px-4 py-3 text-sm">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => patch("published", e.target.checked)}
            />
            Published
          </label>
        </div>

        <div className="flex flex-wrap gap-3">
          <button type="submit" className="gold-button" disabled={saving}>
            {saving ? "Saving..." : initial ? "Update product" : "Create product"}
          </button>
          <button type="button" className="secondary-button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
