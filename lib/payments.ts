import { createHmac, timingSafeEqual } from "node:crypto";
import { feePaise, WORKSHOP } from "@/lib/workshop";

export function paymentKeysConfigured(): boolean {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

export function checkoutReady(): boolean {
  return paymentKeysConfigured() && feePaise() != null;
}

export function publicPaymentKeyId(): string | null {
  return process.env.RAZORPAY_KEY_ID ?? null;
}

export async function createRazorpayOrder(registrationId: string): Promise<{
  id: string;
  amount: number;
  currency: string;
}> {
  const amount = feePaise();
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (amount == null || !keyId || !keySecret) {
    throw new Error("Payment is not configured yet.");
  }

  const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount,
      currency: "INR",
      receipt: registrationId,
      notes: {
        workshop: WORKSHOP.name,
        registration_id: registrationId,
      },
    }),
  });

  if (!response.ok) {
    throw new Error("Unable to start payment checkout.");
  }

  const order = (await response.json()) as {
    id?: string;
    amount?: number;
    currency?: string;
  };
  if (!order.id || !order.amount) {
    throw new Error("Unable to start payment checkout.");
  }

  return {
    id: order.id,
    amount: order.amount,
    currency: order.currency ?? "INR",
  };
}

export function verifyRazorpaySignature(input: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return false;
  const expected = createHmac("sha256", secret)
    .update(`${input.orderId}|${input.paymentId}`)
    .digest("hex");
  const expectedBuffer = Buffer.from(expected);
  const actualBuffer = Buffer.from(input.signature);
  if (expectedBuffer.length !== actualBuffer.length) return false;
  return timingSafeEqual(expectedBuffer, actualBuffer);
}
