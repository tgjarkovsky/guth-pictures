import type { Locale, VoucherProduct } from "./types";

export type OrderInput = {
  productId: string;
  buyerName: string;
  buyerEmail: string;
  recipientName: string;
  dedication?: string;
  locale: Locale;
  terms: boolean;
  website?: string; // honeypot
};

export type ValidOrder = {
  product: VoucherProduct;
  locale: Locale;
  buyer: { name: string; email: string };
  recipient: { name: string };
  dedication?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const DEDICATION_MAX = 160;
export const NAME_MAX = 60;

const str = (v: unknown) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "");

/** Returns a clean order or a field → error-key map. */
export function validateOrder(raw: unknown, products: VoucherProduct[]): { ok: true; value: ValidOrder } | { ok: false; errors: Record<string, string> } {
  const b = (raw ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const locale: Locale = b.locale === "en" ? "en" : "cs";

  if (str(b.website)) return { ok: false, errors: { form: "spam" } };

  const product = products.find((p) => p.active && p.id === b.productId);
  if (!product) errors.productId = "package";

  const buyerName = str(b.buyerName);
  if (!buyerName) errors.buyerName = "required";
  else if (buyerName.length > NAME_MAX) errors.buyerName = "tooLong";

  const buyerEmail = str(b.buyerEmail).toLowerCase();
  if (!EMAIL_RE.test(buyerEmail) || buyerEmail.length > 120) errors.buyerEmail = "email";

  const recipientName = str(b.recipientName);
  const nameError = checkRecipientName(recipientName);
  if (nameError) errors.recipientName = nameError;

  // Keep line breaks out — the dedication is set in two lines on the voucher.
  const dedication = str(b.dedication);
  if (dedication.length > DEDICATION_MAX) errors.dedication = "tooLong";

  if (b.terms !== true) errors.terms = "terms";

  if (Object.keys(errors).length || !product) return { ok: false, errors };
  return {
    ok: true,
    value: {
      product,
      locale,
      buyer: { name: buyerName, email: buyerEmail },
      recipient: { name: recipientName },
      dedication: dedication || undefined,
    },
  };
}

function checkRecipientName(name: string): string | undefined {
  if (!name) return "required";
  if (name.length > NAME_MAX) return "tooLong";
}

export type CardEdit = { recipientName?: string; dedication?: string };

/** The buyer's later edit of the card text. Missing fields stay as they are; an empty dedication clears it. */
export function validateCardEdit(raw: unknown): { ok: true; value: CardEdit } | { ok: false; errors: Record<string, string> } {
  const b = (raw ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const value: CardEdit = {};

  if (b.recipientName !== undefined) {
    value.recipientName = str(b.recipientName);
    const nameError = checkRecipientName(value.recipientName);
    if (nameError) errors.recipientName = nameError;
  }
  if (b.dedication !== undefined) {
    const dedication = str(b.dedication);
    if (dedication.length > DEDICATION_MAX) errors.dedication = "tooLong";
    value.dedication = dedication || undefined;
  }

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value };
}
