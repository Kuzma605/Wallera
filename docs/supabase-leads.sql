-- Таблица заявок для собственного проекта Supabase.
-- Выполнить один раз: Supabase → SQL Editor → New query → вставить → Run.
create table if not exists public.leads (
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
  utm_source text,
  utm_medium text,
  utm_campaign text,
  status text not null default 'new'
);

-- Доступ только с сервера сайта (service role). Посетители сайта читать заявки не могут.
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
grant all on public.leads to service_role;

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_phone_created_idx on public.leads (phone, created_at desc);
