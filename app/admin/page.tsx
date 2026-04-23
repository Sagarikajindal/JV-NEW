import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { isAdminEmail } from "@/lib/auth";
import { getAllProductsForAdmin } from "@/lib/products";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  if (!isAdminEmail(user.email)) {
    return (
      <section className="section-space">
        <div className="container-shell max-w-2xl">
          <div className="card-surface p-8">
            <h1 className="text-3xl font-semibold text-brand-ink">Access denied</h1>
            <p className="mt-3 text-brand-ink/70">
              Your email is signed in, but it is not listed in ADMIN_EMAILS.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const products = await getAllProductsForAdmin();

  return (
    <section className="section-space">
      <div className="container-shell">
        <AdminDashboard
          currentUserEmail={user.email ?? ""}
          initialProducts={products}
        />
      </div>
    </section>
  );
}
