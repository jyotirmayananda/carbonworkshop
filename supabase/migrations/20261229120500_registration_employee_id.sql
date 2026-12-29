-- Add required employee ID to workshop registrations.
-- Existing rows keep an empty value until they are replaced by a new save.

alter table public.workshop_registrations
  add column if not exists employee_id text not null default '';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'workshop_registrations_employee_id_len'
      and conrelid = 'public.workshop_registrations'::regclass
  ) then
    alter table public.workshop_registrations
      add constraint workshop_registrations_employee_id_len
      check (char_length(employee_id) <= 80);
  end if;
end $$;
