export const WORKSHOP = {
  name: "Carbon Credit Workshop",
  headline: "Turning Climate Action Into Measurable Impact.",
  supportingHeadline: "Learn how carbon credits work",
  email: "hello@carboncreditworkshop.example",
  emailIsPlaceholder: true,
  feeInr: 10000,
  gstRate: 0.18,
  dateNote: "Date and venue are confirmed after registration.",
  description:
    "Join the Carbon Credit Workshop to learn what carbon credits are, how they are created, and what makes them credible.",
} as const;

export function gstInr(base: number = WORKSHOP.feeInr): number {
  return Math.round(base * WORKSHOP.gstRate);
}

export function feeTotalInr(base: number = WORKSHOP.feeInr): number {
  return base + gstInr(base);
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatFee(amount: number | null = feeTotalInr()): string {
  if (amount == null) return "Fee to be confirmed";
  return formatInr(amount);
}

export function formatFeeBreakdown(): string {
  const gstPercent = Math.round(WORKSHOP.gstRate * 100);
  return `${formatInr(WORKSHOP.feeInr)} + ${gstPercent}% GST`;
}

export function feePaise(amount: number | null = feeTotalInr()): number | null {
  if (amount == null) return null;
  return Math.round(amount * 100);
}
