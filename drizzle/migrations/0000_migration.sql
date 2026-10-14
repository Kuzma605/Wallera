create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  city text,
  lead_type text not null,
  selected_product text,
  estimated_area numeric,
  estimated_budget numeric,
  installation_requested boolean,
  message text,
  consent boolean not null default false,
  lead_source text,
  contact_method text,
  status text not null default 'new'
);
grant all on public.leads to service_role;
alter table public.leads enable row level security;
create index leads_created_at_idx on public.leads (created_at desc);