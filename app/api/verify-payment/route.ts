import { getRegistration, markPaid } from "@/lib/db";
import { verifyRazorpaySignature } from "@/lib/payments";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      registrationId?: string;
      razorpay_order_id?: string;
      razorpay_payment_id?: string;
      razorpay_signature?: string;
    };

    const registrationId = String(payload.registrationId ?? "").trim();
    const orderId = String(payload.razorpay_order_id ?? "").trim();
    const paymentId = String(payload.razorpay_payment_id ?? "").trim();
    const signature = String(payload.razorpay_signature ?? "").trim();

    if (!registrationId || !orderId || !paymentId || !signature) {
      return Response.json(
        { ok: false, error: "Payment confirmation is incomplete." },
        { status: 400 },
      );
    }

    const record = await getRegistration(registrationId);
    if (!record || record.razorpay_order_id !== orderId) {
      return Response.json(
        { ok: false, error: "Payment could not be matched to this registration." },
        { status: 400 },
      );
    }

    const valid = verifyRazorpaySignature({ orderId, paymentId, signature });
    if (!valid) {
      return Response.json(
        { ok: false, error: "Payment signature could not be verified." },
        { status: 400 },
      );
    }

    await markPaid(registrationId, paymentId);
    return Response.json({
      ok: true,
      registrationId,
      message: "Payment received. Date and venue will be confirmed after registration.",
    });
  } catch {
    return Response.json(
      { ok: false, error: "Unable to verify payment." },
      { status: 500 },
    );
  }
}
