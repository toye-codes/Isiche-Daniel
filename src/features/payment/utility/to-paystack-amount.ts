const PAYSTACK_CURRENCIES = ["NGN", "USD", "GHS", "ZAR", "KES", "XOF"] as const;

type PaystackCurrency = (typeof PAYSTACK_CURRENCIES)[number];

export function toPaystackAmount(amount: string, currency: string): number {
  if (!PAYSTACK_CURRENCIES.includes(currency as PaystackCurrency)) {
    throw new Error(`Unsupported Paystack currency: ${currency}`);
  }

  const normalizedAmount = amount.trim();

  if (!/^\d+(\.\d+)?$/.test(normalizedAmount)) {
    throw new Error("Invalid payment amount");
  }

  const [whole, fraction = ""] = normalizedAmount.split(".");

  // Ignore insignificant trailing zeros from database decimal storage.
  const significantFraction = fraction.replace(/0+$/, "");

  // Paystack requires XOF to be a whole-number amount.
  if (currency === "XOF" && significantFraction.length > 0) {
    throw new Error("XOF payments cannot contain fractional amounts");
  }

  // Other supported currencies allow up to two significant decimal places.
  if (currency !== "XOF" && significantFraction.length > 2) {
    throw new Error("Payment amount has unsupported decimal precision");
  }

  const minorUnits =
    BigInt(whole) * BigInt(100) +
    BigInt((significantFraction + "00").slice(0, 2));

  if (minorUnits <= BigInt(0) || minorUnits > BigInt(Number.MAX_SAFE_INTEGER)) {
    throw new Error("Payment amount is outside the supported range");
  }

  return Number(minorUnits);
}
