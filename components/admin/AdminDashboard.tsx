"use client";

import { useMemo, useState } from "react";
import { LogOut, Pencil, Plus, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/browser";
import { ProductForm } from "@/components/admin/ProductForm";
import type { Product } from "@/lib/types";
import { categoryLabel, formatINR } from "@/lib/utils";

type Props = {
  initialProducts: Product[];
  currentUserEmail: string;
};

export function AdminDashboard({ initialProducts, currentUserEmail }: Props) {
  const supabase = useMemo(() => createClient(), []);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [editing, setEditing] = useState<Product | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const totalInventoryValue = products.reduce(
    (sum, product) => sum + product.price_inr * product.stock,
    0
  );

  async function refreshProducts() {
    const response = await fetch("/api/admin/products");
    const payload = await response.json();

    if (response.ok) {
      setProducts(payload.products as Product[]);
    }
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm("Delete this product?");
    if (!confirmed) return;

    const response = await fetch("/api/admin/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });

    const payload = await response.json();

    if (!response.ok) {
      alert(payload.error ?? "Delete failed");
      return;
    }

    await refreshProducts();
  }

  async function signOut() {
    await supabase.auth.signOut();
    window.location.href = "/admin/login";
  }

  return (
    <div className="space-y-8">
      <div className="card-surface p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-gold">
              Admin dashboard
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-brand-ink">
              Manage inventory and storefront visibility
            </h1>
            <p className="mt-2 text-sm text-brand-ink/70">
              Signed in as {currentUserEmail}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="gold-button" onClick={() => setShowCreate(true)}>
              <Plus className="mr-2 size-4" />
              Add product
            </button>
            <button className="secondary-button" onClick={signOut}>
              <LogOut className="mr-2 size-4" />
              Sign out
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Products" value={String(products.length)} />
        <StatCard
          label="Live on site"
          value={String(products.filter((product) => product.published).length)}
        />
        <StatCard
          label="Featured"
          value={String(products.filter((product) => product.featured).length)}
        />
        <StatCard label="Inventory value" value={formatINR(totalInventoryValue)} />
      </div>

      {showCreate ? (
        <ProductForm
          onCancel={() => setShowCreate(false)}
          onSaved={async () => {
            setShowCreate(false);
            await refreshProducts();
          }}
        />
      ) : null}

      {editing ? (
        <ProductForm
          initial={editing}
          onCancel={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            await refreshProducts();
          }}
        />
      ) : null}

      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-brand-sand/45 text-brand-ink">
              <tr>
                <th className="px-5 py-4 font-medium">Product</th>
                <th className="px-5 py-4 font-medium">Category</th>
                <th className="px-5 py-4 font-medium">Price</th>
                <th className="px-5 py-4 font-medium">Stock</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length ? (
                products.map((product) => (
                  <tr key={product.id} className="border-t border-black/5">
                    <td className="px-5 py-4">
                      <div>
                        <p className="font-medium text-brand-ink">{product.name}</p>
                        <p className="mt-1 text-xs text-brand-ink/60">
                          {product.short_description}
                        </p>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-brand-ink/70">
                      {categoryLabel(product.category)}
                    </td>
                    <td className="px-5 py-4 text-brand-ink/70">
                      {formatINR(product.price_inr)}
                    </td>
                    <td className="px-5 py-4 text-brand-ink/70">{product.stock}</td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        <span className="badge">
                          {product.published ? "Published" : "Hidden"}
                        </span>
                        {product.featured ? <span className="badge">Featured</span> : null}
                        {product.new_arrival ? <span className="badge">New</span> : null}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        <button
                          className="secondary-button"
                          onClick={() => setEditing(product)}
                        >
                          <Pencil className="mr-2 size-4" />
                          Edit
                        </button>
                        <button
                          className="secondary-button"
                          onClick={() => handleDelete(product.id)}
                        >
                          <Trash2 className="mr-2 size-4" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-brand-ink/60">
                    No products yet. Create your first item from the admin panel.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="card-surface p-5">
      <p className="text-sm text-brand-ink/60">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-brand-ink">{value}</p>
    </div>
  );
}
