import { createAdminClient } from "@/lib/supabase/admin";
import { createClient as createServerClient } from "@/lib/supabase/server";
import type { Product, ProductInput, ProductRow } from "@/lib/types";

function normalizeRow(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    category: row.category,
    fabric: row.fabric,
    colors: row.colors ?? [],
    occasion: row.occasion ?? [],
    tags: row.tags ?? [],
    short_description: row.short_description ?? "",
    description: row.description,
    care: row.care ?? "Dry clean only.",
    weight: row.weight ?? null,
    price_inr: row.price_inr,
    price_eur: row.price_eur,
    stock: row.stock,
    featured: row.featured ?? false,
    new_arrival: row.new_arrival ?? false,
    published: row.published ?? false,
    images: row.images ?? [],
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

export async function getPublishedProducts(category?: Product["category"]) {
  const supabase = createServerClient();

  let query = supabase
    .from("products")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (category) {
    query = query.eq("category", category);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return (data as ProductRow[]).map(normalizeRow);
}

export async function getFeaturedProducts(limit = 6) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("published", true)
    .eq("featured", true)
    .order("updated_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(error.message);
  }

  return (data as ProductRow[]).map(normalizeRow);
}

export async function getNewArrivals(limit = 8) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("published", true)
    .eq("new_arrival", true)
    .order("updated_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(error.message);
  }

  return (data as ProductRow[]).map(normalizeRow);
}

export async function getProductBySlug(slug: string) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) return null;
  return normalizeRow(data as ProductRow);
}

export async function getAllProductsForAdmin() {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data as ProductRow[]).map(normalizeRow);
}

export async function createProduct(input: ProductInput) {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("products")
    .insert(input)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return normalizeRow(data as ProductRow);
}

export async function updateProduct(id: string, input: Partial<ProductInput>) {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("products")
    .update(input)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return normalizeRow(data as ProductRow);
}

export async function deleteProduct(id: string) {
  const supabase = createAdminClient();

  const { data: existing, error: readError } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (readError) {
    throw new Error(readError.message);
  }

  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  return normalizeRow(existing as ProductRow);
}
