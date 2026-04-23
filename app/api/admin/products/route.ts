import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminEmail } from "@/lib/auth";
import { destroyCloudinaryImages } from "@/lib/cloudinary";
import {
  createProduct,
  deleteProduct,
  getAllProductsForAdmin,
  updateProduct
} from "@/lib/products";
import { createClient } from "@/lib/supabase/server";
import type { ProductInput } from "@/lib/types";

async function authorize() {
  const supabase = createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  return user && isAdminEmail(user.email);
}

function revalidateProductPaths(slug?: string) {
  revalidatePath("/");
  revalidatePath("/shop/sarees");
  revalidatePath("/shop/lehengas");
  revalidatePath("/admin");

  if (slug) {
    revalidatePath(`/products/${slug}`);
  }
}

export async function GET() {
  if (!(await authorize())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const products = await getAllProductsForAdmin();
    return NextResponse.json({ products });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to load products" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!(await authorize())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = (await request.json()) as ProductInput;
    const product = await createProduct(payload);
    revalidateProductPaths(product.slug);
    return NextResponse.json({ product });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create product" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!(await authorize())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = (await request.json()) as Partial<ProductInput> & { id: string };

    const { id, ...input } = payload;
    const product = await updateProduct(id, input);
    revalidateProductPaths(product.slug);
    return NextResponse.json({ product });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!(await authorize())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = (await request.json()) as { id: string };
    const deleted = await deleteProduct(id);

    await destroyCloudinaryImages(
      deleted.images.map((image) => image.publicId).filter(Boolean)
    );

    revalidateProductPaths(deleted.slug);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to delete product" },
      { status: 500 }
    );
  }
}
