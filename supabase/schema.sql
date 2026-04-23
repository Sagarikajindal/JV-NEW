create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category text not null check (category in ('saree', 'lehenga')),
  fabric text not null default '',
  colors text[] not null default '{}',
  occasion text[] not null default '{}',
  tags text[] not null default '{}',
  short_description text not null default '',
  description text not null,
  care text not null default 'Dry clean only.',
  weight text,
  price_inr integer not null default 0,
  price_eur integer not null default 0,
  stock integer not null default 0,
  featured boolean not null default false,
  new_arrival boolean not null default false,
  published boolean not null default true,
  images jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
before update on public.products
for each row
execute function public.set_updated_at();

alter table public.products enable row level security;

drop policy if exists "public can read published products" on public.products;
create policy "public can read published products"
on public.products
for select
using (published = true);

create index if not exists idx_products_slug on public.products(slug);
create index if not exists idx_products_category on public.products(category);
create index if not exists idx_products_published on public.products(published);
create index if not exists idx_products_featured on public.products(featured);
create index if not exists idx_products_new_arrival on public.products(new_arrival);
