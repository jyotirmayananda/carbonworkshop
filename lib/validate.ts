export type RegistrationInput = {
  name: string;
  email: string;
  phone: string;
  employeeId: string;
  organisation: string;
  city: string;
  question: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function phoneDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function parseRegistration(payload: unknown):
  | { ok: true; data: RegistrationInput }
  | { ok: false; error: string } {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "Please complete the registration form." };
  }

  const body = payload as Record<string, unknown>;
  const data: RegistrationInput = {
    name: String(body.name ?? "").trim(),
    email: String(body.email ?? "").trim().toLowerCase(),
    phone: String(body.phone ?? "").trim(),
    employeeId: String(body.employeeId ?? "").trim(),
    organisation: String(body.organisation ?? "").trim(),
    city: String(body.city ?? "").trim(),
    question: String(body.question ?? "").trim(),
  };

  if (!data.name || !data.email || !data.phone || !data.employeeId || !data.question) {
    return {
      ok: false,
      error: "Name, email, phone, employee ID, and question are required.",
    };
  }
  if (data.name.length > 120) {
    return { ok: false, error: "Please enter a shorter name." };
  }
  if (!EMAIL_PATTERN.test(data.email) || data.email.length > 254) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  const digits = phoneDigits(data.phone);
  if (digits.length < 10 || digits.length > 15) {
    return { ok: false, error: "Please enter a valid phone number." };
  }
  if (data.employeeId.length > 80) {
    return { ok: false, error: "Please enter a shorter employee ID." };
  }
  if (data.organisation.length > 160 || data.city.length > 80) {
    return { ok: false, error: "Please shorten the organisation or city." };
  }
  if (data.question.length > 2000) {
    return { ok: false, error: "Please shorten your question." };
  }

  return { ok: true, data };
}

export function createRegistrationId(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i += 1) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `CCW-${suffix}`;
}
