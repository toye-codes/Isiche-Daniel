"use client";

import { useState, type FormEvent } from "react";
import { validateInquiry } from "../schemas/inquirySchema";
import { submitInquiry } from "../services/submitInquiry";
import type { InquiryErrors, InquiryFormValues } from "../types/inquiry";

const initialValues: InquiryFormValues = {
  fullName: "", email: "", engagementType: "", description: "", phone: "", date: "", location: "", budget: "",
};

export function useInquiryForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  function update<K extends keyof InquiryFormValues>(field: K, value: InquiryFormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("idle");
    setStatusMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validateInquiry(values);
    setErrors(nextErrors);
    setStatusMessage("");
    if (Object.keys(nextErrors).length) {
      setStatus("idle");
      const firstInvalid = event.currentTarget.querySelector<HTMLElement>("[aria-invalid='true']");
      firstInvalid?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const result = await submitInquiry(values);
      if (!result.success) {
        setErrors(result.errors ?? {});
        setStatus("error");
        setStatusMessage(result.message);
        return;
      }

      setStatus("success");
      setStatusMessage("Your enquiry has been sent. Thank you for reaching out.");
      setValues(initialValues);
    } catch (error) {
      setStatus("error");
      setStatusMessage(error instanceof Error ? error.message : "We couldn’t send your enquiry. Please try again later.");
    }
  }

  return { values, errors, status, statusMessage, update, handleSubmit };
}
