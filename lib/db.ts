import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  emptyStoryViews,
  type StoryId,
  type StoryViewCounts,
} from "@/lib/stories";
import { createRegistrationId, type RegistrationInput } from "@/lib/validate";
import { feePaise } from "@/lib/workshop";

export type RegistrationStatus =
  | "pending"
  | "paid"
  | "failed"
  | "payment_unconfigured";

export type RegistrationRecord = {
  registration_id: string;
  name: string;
  email: string;
  phone: string;
  employee_id: string;
  organisation: string;
  city: string;
  question: string;
  amount_paise: number | null;
  status: RegistrationStatus;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
};

const SQLITE_PATH = path.join(process.cwd(), "data", "workshop.sqlite");

let sqlite: DatabaseSync | null = null;
let supabaseAdmin: SupabaseClient | null = null;

function hasSupabaseConfig(): boolean {
  return Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
}

function getSqlite(): DatabaseSync {
  if (sqlite) return sqlite;
  mkdirSync(path.dirname(SQLITE_PATH), { recursive: true });
  sqlite = new DatabaseSync(SQLITE_PATH);
  sqlite.exec(`
    create table if not exists workshop_registrations (
      id integer primary key autoincrement,
      registration_id text not null unique,
      name text not null,
      email text not null,
      phone text not null,
      employee_id text not null default '',
      organisation text not null default '',
      city text not null default '',
      question text not null,
      amount_paise integer,
      status text not null default 'pending',
      razorpay_order_id text unique,
      razorpay_payment_id text unique,
      created_at text not null default (datetime('now')),
      paid_at text
    );
    create index if not exists workshop_registrations_email_idx
      on workshop_registrations (email);
    create index if not exists workshop_registrations_status_idx
      on workshop_registrations (status);
    create table if not exists story_views (
      story_id text primary key,
      views integer not null default 0
    );
  `);
  const columns = sqlite
    .prepare("pragma table_info(workshop_registrations)")
    .all() as { name: string }[];
  if (!columns.some((column) => column.name === "employee_id")) {
    sqlite.exec(
      "alter table workshop_registrations add column employee_id text not null default ''",
    );
  }
  return sqlite;
}

function getSupabaseAdmin(): SupabaseClient {
  if (supabaseAdmin) return supabaseAdmin;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Supabase server credentials are not configured.");
  }
  supabaseAdmin = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return supabaseAdmin;
}

export async function insertRegistration(
  input: RegistrationInput,
  status: RegistrationStatus,
): Promise<RegistrationRecord> {
  const registration_id = createRegistrationId();
  const amount_paise = feePaise();
  const record: RegistrationRecord = {
    registration_id,
    name: input.name,
    email: input.email,
    phone: input.phone,
    employee_id: input.employeeId,
    organisation: input.organisation,
    city: input.city,
    question: input.question,
    amount_paise,
    status,
    razorpay_order_id: null,
    razorpay_payment_id: null,
  };

  if (hasSupabaseConfig()) {
    const { error } = await getSupabaseAdmin()
      .from("workshop_registrations")
      .insert(record);
    if (error) throw new Error(error.message);
    return record;
  }

  getSqlite()
    .prepare(
      `insert into workshop_registrations (
        registration_id, name, email, phone, employee_id, organisation, city, question,
        amount_paise, status
      ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      record.registration_id,
      record.name,
      record.email,
      record.phone,
      record.employee_id,
      record.organisation,
      record.city,
      record.question,
      record.amount_paise,
      record.status,
    );

  return record;
}

export async function getRegistration(
  registrationId: string,
): Promise<RegistrationRecord | null> {
  if (hasSupabaseConfig()) {
    const { data, error } = await getSupabaseAdmin()
      .from("workshop_registrations")
      .select(
        "registration_id, name, email, phone, employee_id, organisation, city, question, amount_paise, status, razorpay_order_id, razorpay_payment_id",
      )
      .eq("registration_id", registrationId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return (data as RegistrationRecord | null) ?? null;
  }

  const row = getSqlite()
    .prepare(
      `select registration_id, name, email, phone, employee_id, organisation, city, question,
              amount_paise, status, razorpay_order_id, razorpay_payment_id
         from workshop_registrations
        where registration_id = ?`,
    )
    .get(registrationId) as RegistrationRecord | undefined;
  return row ?? null;
}

export async function attachOrder(
  registrationId: string,
  orderId: string,
): Promise<void> {
  if (hasSupabaseConfig()) {
    const { error } = await getSupabaseAdmin()
      .from("workshop_registrations")
      .update({ razorpay_order_id: orderId, status: "pending" })
      .eq("registration_id", registrationId);
    if (error) throw new Error(error.message);
    return;
  }

  getSqlite()
    .prepare(
      `update workshop_registrations
          set razorpay_order_id = ?, status = 'pending'
        where registration_id = ?`,
    )
    .run(orderId, registrationId);
}

export async function markPaid(
  registrationId: string,
  paymentId: string,
): Promise<void> {
  if (hasSupabaseConfig()) {
    const { error } = await getSupabaseAdmin()
      .from("workshop_registrations")
      .update({
        razorpay_payment_id: paymentId,
        status: "paid",
        paid_at: new Date().toISOString(),
      })
      .eq("registration_id", registrationId);
    if (error) throw new Error(error.message);
    return;
  }

  getSqlite()
    .prepare(
      `update workshop_registrations
          set razorpay_payment_id = ?, status = 'paid', paid_at = datetime('now')
        where registration_id = ?`,
    )
    .run(paymentId, registrationId);
}

export async function markPaymentUnconfigured(
  registrationId: string,
): Promise<void> {
  if (hasSupabaseConfig()) {
    const { error } = await getSupabaseAdmin()
      .from("workshop_registrations")
      .update({ status: "payment_unconfigured" })
      .eq("registration_id", registrationId);
    if (error) throw new Error(error.message);
    return;
  }

  getSqlite()
    .prepare(
      `update workshop_registrations
          set status = 'payment_unconfigured'
        where registration_id = ?`,
    )
    .run(registrationId);
}

export async function listStoryViews(): Promise<StoryViewCounts> {
  const counts = emptyStoryViews();

  if (hasSupabaseConfig()) {
    const { data, error } = await getSupabaseAdmin()
      .from("story_views")
      .select("story_id, views");
    if (error) throw new Error(error.message);
    for (const row of data ?? []) {
      if (row.story_id in counts) {
        counts[row.story_id as StoryId] = Number(row.views) || 0;
      }
    }
    return counts;
  }

  const rows = getSqlite()
    .prepare("select story_id, views from story_views")
    .all() as { story_id: string; views: number }[];
  for (const row of rows) {
    if (row.story_id in counts) counts[row.story_id as StoryId] = row.views;
  }
  return counts;
}

export async function recordStoryView(id: StoryId): Promise<number> {
  if (hasSupabaseConfig()) {
    const { data, error } = await getSupabaseAdmin().rpc("increment_story_view", {
      p_story_id: id,
    });
    if (error) throw new Error(error.message);
    return Number(data) || 0;
  }

  const row = getSqlite()
    .prepare(
      `insert into story_views (story_id, views) values (?, 1)
         on conflict(story_id) do update set views = views + 1
       returning views`,
    )
    .get(id) as { views: number };
  return row.views;
}

export function sqlitePathForTests(): string {
  return SQLITE_PATH;
}
