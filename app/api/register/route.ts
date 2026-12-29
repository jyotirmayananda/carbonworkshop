import { insertRegistration } from "@/lib/db";
import { checkoutReady } from "@/lib/payments";
import { parseRegistration } from "@/lib/validate";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = parseRegistration(payload);
    if (!parsed.ok) {
      return Response.json({ ok: false, error: parsed.error }, { status: 400 });
    }

    const paymentConfigured = checkoutReady();
    const record = await insertRegistration(
      parsed.data,
      paymentConfigured ? "pending" : "payment_unconfigured",
    );

    return Response.json({
      ok: true,
      registrationId: record.registration_id,
      paymentConfigured,
      message: paymentConfigured
        ? "Registration saved. Continue to payment."
        : "Registration saved. Payment is not configured yet.",
    });
  } catch {
    return Response.json(
      { ok: false, error: "Unable to save the registration. Please try again." },
      { status: 500 },
    );
  }
}
