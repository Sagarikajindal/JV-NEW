# Jindal Vastrakala — Seamless Store + Admin Repo

A clean rebuild of the Jindal Vastrakala website with:

- **Next.js App Router**
- **Supabase** for products + admin auth
- **Cloudinary** for product image uploads
- **Server-only admin writes**
- **Public storefront fed directly from Supabase**

This repo is designed to replace an earlier setup where the admin flow was brittle and product management was not production-safe.

---

## What is fixed in this rebuild

### 1) No more in-memory admin
Products are stored in **Supabase**, so anything you add in the admin panel appears on the site and stays there after deploys and refreshes.

### 2) No client-side admin secret
There is **no `NEXT_PUBLIC_ADMIN_PASSWORD`**.  
Admin access uses **Supabase Auth** and a server-side `ADMIN_EMAILS` allowlist.

### 3) Cloudinary stays server-side
Images are uploaded through a secure server route using the **Cloudinary Node SDK**.  
Your `CLOUDINARY_API_SECRET` never touches the browser.

### 4) Clean Supabase split
The repo separates:
- browser client
- server client
- admin/service-role client

### 5) Product deletes also clean Cloudinary assets
When you delete a product, the app can also delete its Cloudinary images using their `public_id`s.

---

## Folder structure

```bash
app/
  admin/
  api/admin/products/
  api/admin/uploads/
  products/[slug]/
  shop/[category]/
components/
  admin/
  site/
lib/
  supabase/
  auth.ts
  cloudinary.ts
  products.ts
  types.ts
  utils.ts
supabase/
  schema.sql
```

---

## Step 1 — Create a Supabase project

Create a new project in Supabase, then run the SQL from:

```bash
supabase/schema.sql
```

This creates the `products` table and the public-read policy for published items.

---

## Step 2 — Create your admin user

Use the Supabase dashboard:

- **Authentication**
- **Users**
- create a user with your email and password

Then put that email into:

```env
ADMIN_EMAILS=you@example.com
```

You can add multiple emails separated by commas.

---

## Step 3 — Create a Cloudinary account

From Cloudinary, copy:

- cloud name
- API key
- API secret

Put them into `.env.local`.

---

## Step 4 — Add environment variables

Copy `.env.example` to `.env.local` and fill in all values.

Important ones:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_EMAILS=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
NEXT_PUBLIC_WHATSAPP_NUMBER=
```

---

## Step 5 — Install and run

```bash
npm install
npm run dev
```

Open:

- `http://localhost:3000` → website
- `http://localhost:3000/admin/login` → admin login

---

## Step 6 — Deploy to Vercel

1. Push this repo to GitHub
2. Import into Vercel
3. Add the same environment variables in Vercel
4. Deploy

---

## Product model

Each product supports:

- name
- slug
- category
- fabric
- colors
- price in INR / EUR
- description
- short description
- stock
- featured
- new arrival
- published
- multiple images
- tags
- care instructions
- weight

---

## Suggested migration path from old repo

1. Create a **new GitHub repository**
2. Upload this rebuilt code
3. Create a **new Supabase table** with `schema.sql`
4. Re-upload product images through the new admin panel
5. Point your Vercel project to the new repo

---

## Notes

- The storefront only shows **published** products.
- The admin panel shows **all** products.
- Image uploads go to a `jindal-vastrakala/products` Cloudinary folder.
- The service role key is only used on the server.

---

## Nice upgrades you can add later

- order enquiry form saved to Supabase
- product search
- filters by color/fabric/occasion
- image drag-and-drop sorting
- reels field for each product
- customer leads / appointment booking
- WhatsApp quote requests saved in Supabase

