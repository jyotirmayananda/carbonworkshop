export const WORKSHOP = {
  name: "Carbon Credit Workshop",
  headline: "Turning Climate Action Into Measurable Impact.",
  supportingHeadline: "Learn how carbon credits work",
  email: "hello@carboncreditworkshop.example",
  emailIsPlaceholder: true,
  feeInr: 10000,
  dateNote: "Date and venue are confirmed after registration.",
  description:
    "Join the Carbon Credit Workshop to learn what carbon credits are, how they are created, and what makes them credible.",
} as const;

export function formatFee(amount: number | null = WORKSHOP.feeInr): string {
  if (amount == null) return "Fee to be confirmed";
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function feePaise(amount: number | null = WORKSHOP.feeInr): number | null {
  if (amount == null) return null;
  return Math.round(amount * 100);
}
