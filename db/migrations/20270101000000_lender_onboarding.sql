-- Extra answers from the lender onboarding form (designation, website, RBI registration, products, states, integration).
alter table waitlist add column if not exists details jsonb;
