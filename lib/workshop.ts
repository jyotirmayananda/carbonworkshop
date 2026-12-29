export const WORKSHOP = {
  name: "Carbon Credit Workshop",
  headline: "Turning Climate Action Into Measurable Impact.",
  supportingHeadline: "Learn how carbon credits work",
  email: "hello@carboncreditworkshop.example",
  emailIsPlaceholder: true,
  feeInr: 10000,
  dateNote: "Date and venue are confirmed after registration.",
  description:
    "A practical Carbon Credit Workshop for businesses, communities, and participants who want clear carbon-credit knowledge.",
} as const;

export function formatFee(amount: number | null = WORKSHOP.feeInr): string {
  if (amount == null) return "Fee to be confirmed";
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function feePaise(amount: number | null = WORKSHOP.feeInr): number | null {
  if (amount == null) return null;
  return Math.round(amount * 100);
}
