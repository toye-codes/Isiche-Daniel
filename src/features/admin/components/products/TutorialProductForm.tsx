"use client";

import Link from "next/link";
import { useTutorialProductForm } from "../../hooks/useTutorialProductForm";

const currencies = ["NGN", "USD", "EUR"] as const;

export function TutorialProductForm() {
  const { error, success, pending, handleSubmit } = useTutorialProductForm();

  return <>
    {error && <p className="admin-form-error" role="alert">{error}</p>}
    {success && <p className="admin-form-success" role="status">Tutorial draft created.</p>}
    <form onSubmit={handleSubmit} className="admin-panel admin-form">
      <div className="admin-form-grid">
        <label>Tutorial title<input name="title" required maxLength={160} autoComplete="off" /></label>
        <label>URL slug<input name="slug" required maxLength={180} pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="modern-blues-guitar" autoComplete="off" /></label>
        <label className="admin-full-width">Description<textarea name="description" rows={4} required maxLength={5000} /></label>
        <label>Skill level<select name="skillLevel" required defaultValue=""><option value="" disabled>Select a level</option><option value="BEGINNER">Beginner</option><option value="INTERMEDIATE">Intermediate</option><option value="ADVANCED">Advanced</option></select></label>
        <label>Tutorial URL<input name="tutorialUrl" type="url" placeholder="https://…" /></label>
        <fieldset className="admin-price-fields admin-full-width"><legend>Prices</legend><div className="admin-form-grid">{currencies.map((currency) => <label key={currency}>{currency}{currency === "NGN" ? " (required)" : " (optional)"}<input name={`price_${currency}`} type="number" min="0.001" step="0.001" required={currency === "NGN"} inputMode="decimal" /></label>)}</div></fieldset>
      </div>
      <div className="admin-form-actions"><Link className="admin-secondary-button" href="/admin/products">Cancel</Link><button className="admin-button" type="submit" disabled={pending}>{pending ? "Creating…" : "Create tutorial draft"}</button></div>
    </form>
  </>;
}
