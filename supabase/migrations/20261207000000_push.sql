-- Prenumerationer och skickade notiser. RLS på utan policies: bara service role (edge function) kommer åt tabellerna.
create table if not exists public.push_subscriptions (
  endpoint text primary key,
  p256dh text not null,
  auth text not null,
  alerts jsonb not null,
  prewarn int not null default 15,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.push_sent (
  endpoint text not null references public.push_subscriptions(endpoint) on delete cascade,
  key text not null,
  sent_at timestamptz not null default now(),
  primary key (endpoint, key)
);

alter table public.push_subscriptions enable row level security;
alter table public.push_sent enable row level security;
