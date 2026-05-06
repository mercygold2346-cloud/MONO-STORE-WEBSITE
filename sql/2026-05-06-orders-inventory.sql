create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  "userEmail" text not null,
  items jsonb not null default '[]'::jsonb,
  "totalItems" integer not null default 0,
  "totalPrice" numeric(12,2) not null default 0,
  status text not null default 'paid',
  "paymentSessionId" text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_user_email on public.orders("userEmail");
create index if not exists idx_orders_status on public.orders(status);
create index if not exists idx_orders_created_at on public.orders(created_at desc);

create table if not exists public.inventory (
  "productId" text primary key,
  "productName" text not null,
  category text not null default 'adults',
  stock integer not null default 50,
  "reorderLevel" integer not null default 10,
  updated_at timestamptz not null default now()
);

create index if not exists idx_inventory_category on public.inventory(category);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
before update on public.orders
for each row
execute function public.set_updated_at();

drop trigger if exists trg_inventory_updated_at on public.inventory;
create trigger trg_inventory_updated_at
before update on public.inventory
for each row
execute function public.set_updated_at();
