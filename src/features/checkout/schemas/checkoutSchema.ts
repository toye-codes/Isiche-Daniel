export const checkoutFieldLimits = {
  fullName: 100,
  email: 254,
  phone: 32,
} as const;

export type CheckoutField = keyof typeof checkoutFieldLimits;
export type CheckoutFieldErrors = Partial<Record<CheckoutField, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s().-]+$/;

export function normalizeCheckoutEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function normalizeCheckoutPhone(value: string): string {
  return value.trim().replace(/[\s().-]/g, "");
}

export function validateCheckoutCustomer(input: {
  fullName: unknown;
  email: unknown;
  phone: unknown;
}): CheckoutFieldErrors {
  const errors: CheckoutFieldErrors = {};
  const fullName = typeof input.fullName === "string" ? input.fullName.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const phone = typeof input.phone === "string" ? input.phone.trim() : "";

  if (!fullName) errors.fullName = "Enter your full name.";
  else if (fullName.length < 2 || fullName.length > checkoutFieldLimits.fullName) {
    errors.fullName = "Name must be between 2 and 100 characters.";
  }

  if (!email) errors.email = "Enter your email address.";
  else if (email.length > checkoutFieldLimits.email || !emailPattern.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  const phoneDigits = phone.replace(/\D/g, "").length;
  if (!phone) errors.phone = "Enter your phone number.";
  else if (
    phone.length > checkoutFieldLimits.phone ||
    !phonePattern.test(phone) ||
    phoneDigits < 7 ||
    phoneDigits > 15
  ) {
    errors.phone = "Enter a valid phone number, including its country code if needed.";
  }

  return errors;
}
