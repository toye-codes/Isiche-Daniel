import assert from "node:assert/strict";
import test from "node:test";
import {
  normalizeCheckoutEmail,
  normalizeCheckoutPhone,
  validateCheckoutCustomer,
} from "./checkoutSchema";

const validCustomer = {
  fullName: "  Alex Guitarist  ",
  email: "  Alex@example.com ",
  phone: "+234 (801) 234-5678",
};

test("validates and normalizes guest checkout customer details", () => {
  assert.deepEqual(validateCheckoutCustomer(validCustomer), {});
  assert.equal(normalizeCheckoutEmail(validCustomer.email), "alex@example.com");
  assert.equal(normalizeCheckoutPhone(validCustomer.phone), "+2348012345678");
});

test("requires name, email and phone and rejects malformed values", () => {
  assert.ok(validateCheckoutCustomer({ fullName: "", email: "", phone: "" }).fullName);
  assert.ok(validateCheckoutCustomer({ ...validCustomer, email: "alex@invalid" }).email);
  assert.ok(validateCheckoutCustomer({ ...validCustomer, phone: "letters only" }).phone);
});
