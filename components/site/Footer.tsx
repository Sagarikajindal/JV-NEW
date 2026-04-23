export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="container-shell flex flex-col gap-4 py-8 text-sm text-brand-ink/70 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold tracking-[0.18em] text-brand-ink">
            JINDAL VASTRAKALA
          </p>
          <p>Chandni Chowk inspired ethnicwear storefront and admin system.</p>
        </div>
        <p>Built with Next.js, Supabase, and Cloudinary.</p>
      </div>
    </footer>
  );
}
