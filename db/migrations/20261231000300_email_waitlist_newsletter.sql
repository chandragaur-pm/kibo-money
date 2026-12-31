-- Email-only waitlist (borrowers and DSA partners) and newsletter subscribers.
alter table waitlist alter column name drop not null;
alter table waitlist drop constraint if exists waitlist_kind_check;
alter table waitlist add constraint waitlist_kind_check check (kind in ('borrower','lender','partner'));
create unique index if not exists waitlist_kind_email on waitlist (kind, lower(email)) where email is not null and kind in ('borrower','partner');

create table if not exists subscribers (
  id bigserial primary key,
  email text not null,
  source text,
  status text not null default 'active' check (status in ('active','unsubscribed')),
  token text not null unique,
  consent_text text not null,
  ip text,
  created_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);
create unique index if not exists subscribers_email on subscribers (lower(email));
