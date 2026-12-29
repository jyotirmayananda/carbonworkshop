"use client";

import { FormEvent, useState } from "react";
import { PressableButton } from "@/components/Pressable";
import { WORKSHOP } from "@/lib/workshop";

type RazorpaySuccess = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayCheckout = {
  open: () => void;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayCheckout;
  }
}

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  employeeId: "",
  organisation: "",
  city: "",
  question: "",
};

async function loadCheckoutScript(): Promise<boolean> {
  if (window.Razorpay) return true;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Unable to load checkout."));
    document.body.appendChild(script);
  });
  return Boolean(window.Razorpay);
}

export default function RegisterForm() {
  const [form, setForm] = useState(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState("");

  function update(field: keyof typeof EMPTY, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setResult("");

    try {
      const registerResponse = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const registerData = (await registerResponse.json()) as {
        ok: boolean;
        error?: string;
        registrationId?: string;
        paymentConfigured?: boolean;
        message?: string;
      };

      if (!registerResponse.ok || !registerData.ok || !registerData.registrationId) {
        throw new Error(registerData.error ?? "Unable to save the registration.");
      }

      const orderResponse = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ registrationId: registerData.registrationId }),
      });
      const orderData = (await orderResponse.json()) as {
        ok: boolean;
        error?: string;
        paymentConfigured?: boolean;
        keyId?: string | null;
        orderId?: string;
        amount?: number;
        currency?: string;
        name?: string;
        description?: string;
        prefill?: { name: string; email: string; contact: string };
        message?: string;
      };

      if (!orderResponse.ok || !orderData.ok) {
        setResult(
          `Registration ${registerData.registrationId} is saved. Payment is not configured yet.`,
        );
        setForm(EMPTY);
        return;
      }

      if (!orderData.paymentConfigured || !orderData.keyId || !orderData.orderId) {
        setResult(
          `Registration ${registerData.registrationId} is saved. Payment is not configured yet.`,
        );
        setForm(EMPTY);
        return;
      }

      const loaded = await loadCheckoutScript();
      if (!loaded || !window.Razorpay) {
        setResult(
          `Registration ${registerData.registrationId} is saved. Payment checkout could not be opened.`,
        );
        return;
      }

      const checkout = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency ?? "INR",
        name: orderData.name ?? WORKSHOP.name,
        description: orderData.description,
        order_id: orderData.orderId,
        prefill: orderData.prefill,
        handler: async (payment: RazorpaySuccess) => {
          const verifyResponse = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              registrationId: registerData.registrationId,
              ...payment,
            }),
          });
          const verifyData = (await verifyResponse.json()) as {
            ok: boolean;
            error?: string;
            message?: string;
          };
          if (!verifyResponse.ok || !verifyData.ok) {
            setError(verifyData.error ?? "Payment could not be verified.");
            return;
          }
          setResult(verifyData.message ?? "Payment received.");
          setForm(EMPTY);
        },
      });
      checkout.open();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to save the registration.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="register-form">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field
          label="Name"
          name="name"
          value={form.name}
          onChange={(value) => update("name", value)}
          required
          autoComplete="name"
        />
        <Field
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={(value) => update("email", value)}
          required
          autoComplete="email"
        />
        <Field
          label="Phone"
          name="phone"
          value={form.phone}
          onChange={(value) => update("phone", value)}
          required
          autoComplete="tel"
        />
        <Field
          label="Employee ID"
          name="employeeId"
          value={form.employeeId}
          onChange={(value) => update("employeeId", value)}
          required
        />
        <Field
          label="Organisation"
          name="organisation"
          value={form.organisation}
          onChange={(value) => update("organisation", value)}
          autoComplete="organization"
        />
        <Field
          label="City"
          name="city"
          value={form.city}
          onChange={(value) => update("city", value)}
          autoComplete="address-level2"
        />
      </div>
      <label className="mt-3 block text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-violet/70">
        Question / Message
        <textarea
          name="question"
          required
          rows={4}
          value={form.question}
          onChange={(event) => update("question", event.target.value)}
          className="field-input field-modern mt-2"
        />
      </label>

      {error ? (
        <p
          className="msg-fade mt-4 bg-[#f4e4e1] px-4 py-3 text-sm text-[#7a2e24]"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      {result ? (
        <p
          className="msg-fade mt-4 bg-wash px-4 py-3 text-sm text-violet"
          role="status"
        >
          {result}
        </p>
      ) : null}

      <PressableButton
        type="submit"
        disabled={submitting}
        className="btn-primary pulse-cta mt-5 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Saving registration..." : "Register for the workshop"}
      </PressableButton>
    </form>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  autoComplete,
  className = "",
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <label
      className={`block text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-violet/70 ${className}`.trim()}
    >
      {label}
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="field-input field-modern mt-2"
      />
    </label>
  );
}
