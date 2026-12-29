import {
  attachOrder,
  getRegistration,
  markPaymentUnconfigured,
} from "@/lib/db";
import {
  checkoutReady,
  createRazorpayOrder,
  publicPaymentKeyId,
} from "@/lib/payments";
import { WORKSHOP } from "@/lib/workshop";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as { registrationId?: string };
    const registrationId = String(payload.registrationId ?? "").trim();
    if (!/^CCW-[A-Z0-9]{6}$/.test(registrationId)) {
      return Response.json(
        { ok: false, error: "A saved registration is required before payment." },
        { status: 400 },
      );
    }

    const record = await getRegistration(registrationId);
    if (!record) {
      return Response.json(
        { ok: false, error: "Registration was not found." },
        { status: 404 },
      );
    }

    if (!checkoutReady()) {
      await markPaymentUnconfigured(registrationId);
      return Response.json({
        ok: true,
        paymentConfigured: false,
        registrationId,
        message: "Registration saved. Payment is not configured yet.",
      });
    }

    const order = await createRazorpayOrder(registrationId);
    await attachOrder(registrationId, order.id);

    return Response.json({
      ok: true,
      paymentConfigured: true,
      registrationId,
      keyId: publicPaymentKeyId(),
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      name: WORKSHOP.name,
      description: "Carbon Credit Workshop registration",
      prefill: {
        name: record.name,
        email: record.email,
        contact: record.phone,
      },
    });
  } catch {
    return Response.json(
      { ok: false, error: "Unable to start payment checkout." },
      { status: 500 },
    );
  }
}
