"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createTutorialProduct } from "../actions/create-tutorial-product";

const currencies = ["NGN", "USD", "EUR"] as const;

export function useTutorialProductForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    setSuccess(false);
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const prices = currencies.map((currency) => ({ currency, amount: String(form.get(`price_${currency}`) ?? "").trim() })).filter((price) => price.amount);

    try {
      await createTutorialProduct({
        title: String(form.get("title") ?? "").trim(),
        slug: String(form.get("slug") ?? "").trim().toLowerCase(),
        description: String(form.get("description") ?? "").trim(),
        skillLevel: String(form.get("skillLevel") ?? ""),
        tutorialUrl: String(form.get("tutorialUrl") ?? "").trim(),
        prices,
      });
      setSuccess(true);
      router.refresh();
      formElement.reset();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not create the tutorial draft.");
    } finally {
      setPending(false);
    }
  }

  return { pending, error, success, handleSubmit };
}
