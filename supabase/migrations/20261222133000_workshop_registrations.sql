-- Carbon Credit Workshop registrations.
-- Apply this on a dedicated Carbon Credit Workshop Supabase project.
-- Public roles have no table access. The Next.js server uses the service role.

create table if not exists public.workshop_registrations (
  id bigint generated always as identity primary key,
  registration_id text not null unique,
  name text not null,
  email text not null,
  phone text not null,
  organisation text not null default '',
  city text not null default '',
  question text not null,
  amount_paise integer,
  status text not null default 'pending',
  razorpay_order_id text unique,
  razorpay_payment_id text unique,
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  constraint workshop_registrations_id_format
    check (registration_id ~ '^CCW-[A-Z0-9]{6}$'),
  constraint workshop_registrations_name_len
    check (char_length(name) between 1 and 120),
  constraint workshop_registrations_email_len
    check (char_length(email) between 3 and 254),
  constraint workshop_registrations_phone_len
    check (char_length(phone) between 10 and 20),
  constraint workshop_registrations_question_len
    check (char_length(question) between 1 and 2000),
  constraint workshop_registrations_status_check
    check (status in ('pending', 'paid', 'failed', 'payment_unconfigured'))
);

create index if not exists workshop_registrations_email_idx
  on public.workshop_registrations (email);

create index if not exists workshop_registrations_status_idx
  on public.workshop_registrations (status);

alter table public.workshop_registrations enable row level security;
alter table public.workshop_registrations force row level security;

revoke all on table public.workshop_registrations from anon, authenticated, public;
grant select, insert, update on table public.workshop_registrations to service_role;
grant usage, select on sequence public.workshop_registrations_id_seq to service_role;
