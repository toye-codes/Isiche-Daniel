import assert from "node:assert/strict";
import test from "node:test";
import { validateInquiry } from "./inquirySchema";

const validInquiry = {
  fullName: "Alex Guitarist",
  email: "alex@example.com",
  engagementType: "Studio session",
  description: "I would like to discuss recording guitar for an upcoming project.",
  phone: "",
  date: "",
  location: "",
  budget: "",
};

test("validates the existing Hire Me enquiry fields", () => {
  assert.deepEqual(validateInquiry(validInquiry), {});
});

test("rejects malformed, unsupported and invalid date submissions", () => {
  assert.ok(validateInquiry(null).fullName);
  assert.ok(validateInquiry({ ...validInquiry, engagementType: "Unknown" }).engagementType);
  assert.ok(validateInquiry({ ...validInquiry, date: "2026-02-30" }).date);
  assert.ok(validateInquiry({ ...validInquiry, phone: 123 }).phone);
});
