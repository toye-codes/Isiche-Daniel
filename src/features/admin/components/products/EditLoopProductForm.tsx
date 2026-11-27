"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { updateLoopProduct } from "../../actions/manage-loop-product";
import { ProductThumbnailUpload } from "./ProductThumbnailUpload";

const currencies = ["NGN", "USD", "EUR"] as const;
type Props = {
  id: string;
  title: string;
  slug: string;
  description: string;
  bpm: number | null;
  musicalKey: string | null;
  audioFormat: string | null;
  thumbnailUrl: string | null;
  prices: { currency: string; amount: string }[];
};

export function EditLoopProductForm({ product }: { product: Props }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    const prices = currencies
      .map((currency) => ({
        currency,
        amount: String(form.get(`price_${currency}`) ?? "").trim(),
      }))
      .filter((price) => price.amount);
    try {
      await updateLoopProduct(product.id, {
        title: String(form.get("title") ?? "").trim(),
        slug: String(form.get("slug") ?? "").trim(),
        description: String(form.get("description") ?? "").trim(),
        bpm: Number(form.get("bpm")),
        musicalKey: String(form.get("musicalKey") ?? "").trim(),
        audioFormat: product.audioFormat ?? "WAV",
        prices,
      }, thumbnailFile);
      router.push("/admin/products");
      router.refresh();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Could not update this product.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      {error && (
        <p className="admin-form-error" role="alert">
          {error}
        </p>
      )}
      <form onSubmit={submit} className="admin-panel admin-form">
        <div className="admin-form-grid">
          <label>
            Product title
            <input
              name="title"
              required
              maxLength={160}
              defaultValue={product.title}
            />
          </label>
          <label>
            URL slug
            <input
              name="slug"
              required
              maxLength={180}
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              defaultValue={product.slug}
            />
          </label>
          <label className="admin-full-width">
            Description
            <textarea
              name="description"
              rows={4}
              required
              maxLength={5000}
              defaultValue={product.description}
            />
          </label>
          <ProductThumbnailUpload existingUrl={product.thumbnailUrl} onChange={setThumbnailFile} />
          <label>
            BPM
            <input
              name="bpm"
              type="number"
              min="1"
              max="400"
              step="1"
              required
              defaultValue={product.bpm ?? ""}
            />
          </label>
          <label>
            Musical key
            <input
              name="musicalKey"
              required
              maxLength={40}
              defaultValue={product.musicalKey ?? ""}
            />
          </label>
          <fieldset className="admin-price-fields admin-full-width">
            <legend>Prices</legend>
            <div className="admin-form-grid">
              {currencies.map((currency) => (
                <label key={currency}>
                  {currency}
                  {currency === "NGN" ? " (required)" : " (optional)"}
                  <input
                    name={`price_${currency}`}
                    type="number"
                    min="0.001"
                    step="0.001"
                    required={currency === "NGN"}
                    defaultValue={
                      product.prices.find(
                        (price) => price.currency === currency,
                      )?.amount ?? ""
                    }
                  />
                </label>
              ))}
            </div>
          </fieldset>
          <p className="admin-muted admin-full-width">
            Audio format: {product.audioFormat ?? "Not set"}. Replace or retry
            audio from the Products list.
          </p>
        </div>
        <div className="admin-form-actions">
          <Link className="admin-secondary-button" href="/admin/products">
            Cancel
          </Link>
          <button className="admin-button" type="submit" disabled={pending}>
            {pending ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </>
  );
}
