create table if not exists complaints (
  id bigserial primary key,
  ref text not null unique,
  topic text not null,
  name text not null,
  email text not null,
  phone text,
  message text not null,
  status text not null default 'open' check (status in ('open','in_progress','resolved')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);
