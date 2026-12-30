-- Kibo schema (PostgreSQL 13+)

create table if not exists lenders (
  id bigserial primary key,
  name text not null unique,
  product text not null default 'personal_loan',
  min_amount integer not null,
  max_amount integer not null,
  min_income integer not null,
  min_age integer not null default 21,
  max_age integer not null default 60,
  employment_types text[] not null default '{salaried}',
  income_multiplier numeric(4,1) not null default 8,
  rate_min numeric(5,2) not null,
  rate_max numeric(5,2) not null,
  tenure_min integer not null default 6,
  tenure_max integer not null default 48,
  payout_bps integer not null default 100,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists users (
  id bigserial primary key,
  email text not null unique,
  password_hash text not null,
  role text not null check (role in ('admin','partner','lender')),
  name text not null,
  lender_id bigint references lenders(id),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists partners (
  id bigserial primary key,
  user_id bigint not null unique references users(id),
  business_name text not null,
  partner_type text not null default 'dsa' check (partner_type in ('dsa','channel','connector')),
  city text not null,
  phone text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  share_pct numeric(5,2) not null default 60,
  created_at timestamptz not null default now()
);

create table if not exists leads (
  id bigserial primary key,
  token text not null unique,
  source text not null check (source in ('direct','partner')),
  partner_id bigint references partners(id),
  full_name text not null,
  phone text not null,
  email text,
  dob date not null,
  city text not null,
  pincode text not null,
  employment_type text not null check (employment_type in ('salaried','self_employed')),
  monthly_income integer not null,
  loan_amount integer not null,
  purpose text,
  phone_verified_at timestamptz,
  status text not null default 'new' check (status in ('new','verified','shared','withdrawn')),
  created_at timestamptz not null default now()
);
create index if not exists leads_phone_idx on leads(phone);
create index if not exists leads_partner_idx on leads(partner_id);

create table if not exists otps (
  id bigserial primary key,
  lead_id bigint not null references leads(id) on delete cascade,
  code_hash text not null,
  expires_at timestamptz not null,
  attempts integer not null default 0,
  consumed boolean not null default false,
  created_at timestamptz not null default now()
);

-- Every consent the customer gives or withdraws, with the exact text shown.
create table if not exists consents (
  id bigserial primary key,
  lead_id bigint not null references leads(id) on delete cascade,
  lender_id bigint references lenders(id),   -- null = consent to the platform itself
  purpose text not null,
  policy_version text not null,
  text_snapshot text not null,
  ip text,
  user_agent text,
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);
create index if not exists consents_lead_idx on consents(lead_id);

-- A "case": one lead submitted to one lender, after the customer chose that lender.
create table if not exists cases (
  id bigserial primary key,
  lead_id bigint not null references leads(id) on delete cascade,
  lender_id bigint not null references lenders(id),
  status text not null default 'submitted'
    check (status in ('submitted','in_review','approved','rejected','disbursed','withdrawn')),
  approved_amount integer,
  disbursed_amount integer,
  disbursed_at timestamptz,
  lender_payout numeric(12,2),
  partner_payout numeric(12,2),
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (lead_id, lender_id)
);
create index if not exists cases_lender_idx on cases(lender_id);

create table if not exists audit_log (
  id bigserial primary key,
  actor_user_id bigint references users(id),
  action text not null,
  entity text not null,
  entity_id text,
  meta jsonb,
  created_at timestamptz not null default now()
);

-- Pre-launch waitlist: borrowers and lenders who want to hear when Kibo Money goes live.
create table if not exists waitlist (
  id bigserial primary key,
  kind text not null check (kind in ('borrower','lender')),
  name text not null,
  phone text,
  email text,
  city text,
  organisation text,
  org_type text,
  note text,
  source text,
  created_at timestamptz not null default now()
);
create unique index if not exists waitlist_borrower_phone on waitlist (phone) where kind = 'borrower';
create unique index if not exists waitlist_lender_email on waitlist (email) where kind = 'lender';

-- Partner onboarding: invite codes, business, KYC and payout details.
alter table partners add column if not exists ref_code text unique;
alter table partners add column if not exists referred_by bigint references partners(id);
alter table partners add column if not exists constitution text;
alter table partners add column if not exists pan text;
alter table partners add column if not exists gstin text;
alter table partners add column if not exists address text;
alter table partners add column if not exists pincode text;
alter table partners add column if not exists cities_served text;
alter table partners add column if not exists products text[];
alter table partners add column if not exists monthly_volume text;
alter table partners add column if not exists years_experience integer;
alter table partners add column if not exists bank_account_name text;
alter table partners add column if not exists bank_account_no text;
alter table partners add column if not exists bank_ifsc text;
alter table partners add column if not exists agreement_version text;
alter table partners add column if not exists agreement_accepted_at timestamptz;
alter table partners add column if not exists verified_pan boolean not null default false;
alter table partners add column if not exists verified_gst boolean not null default false;
alter table partners add column if not exists verified_bank boolean not null default false;
