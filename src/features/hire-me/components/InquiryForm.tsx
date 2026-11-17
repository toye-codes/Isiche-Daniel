"use client";

import { inquiryLimits } from "../schemas/inquirySchema";
import { useInquiryForm } from "../hooks/useInquiryForm";
import { engagementTypes } from "../types/inquiry";

export function InquiryForm() {
  const { values, errors, status, statusMessage, update, handleSubmit } = useInquiryForm();

  const fieldClass = "mt-2 min-h-13 w-full border border-black/15 bg-[#fafaf8] px-4 py-3 text-sm text-[#111111] outline-none transition placeholder:text-[#898681] focus:border-[#B3131B] focus:ring-2 focus:ring-[#B3131B]/15";
  const labelClass = "block text-sm font-semibold text-[#222222]";
  const errorText = (field: keyof typeof errors) => errors[field] ? <span id={`${field}-error`} className="mt-1.5 block text-xs font-medium text-[#b42318]">{errors[field]}</span> : null;
  const describedBy = (field: keyof typeof errors) => errors[field] ? `${field}-error` : undefined;

  return (
    <section id="enquiry" className="scroll-mt-24 bg-[#f2f1ee] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#B3131B] uppercase">Project enquiry</p>
          <h2 className="max-w-lg font-display text-5xl leading-[0.95] font-bold sm:text-6xl md:text-7xl">Start with<br />the details.</h2>
          <p className="mt-6 max-w-md text-base leading-7 text-[#66615c]">A few details help shape the conversation. Tell me what you’re planning, and what you’d like the music to do.</p>
          <div className="mt-10 border-t border-black/10 pt-5 text-sm text-[#77736f]"><span className="font-semibold text-[#111111]">A note on delivery</span><p className="mt-2 max-w-sm leading-6">The enquiry form is being prepared, but delivery hasn’t been connected yet. Submissions will not be sent until that’s configured.</p></div>
        </div>

        <form className="bg-white p-5 shadow-[0_20px_60px_rgba(17,17,17,0.07)] sm:p-8 md:p-10" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="fullName">Full name <span className="text-[#B3131B]">*</span></label>
              <input className={fieldClass} id="fullName" name="fullName" autoComplete="name" required maxLength={inquiryLimits.name} value={values.fullName} onChange={(event) => update("fullName", event.target.value)} placeholder="Your name" aria-invalid={Boolean(errors.fullName)} aria-describedby={describedBy("fullName")} />
              {errorText("fullName")}
            </div>
            <div>
              <label className={labelClass} htmlFor="email">Email address <span className="text-[#B3131B]">*</span></label>
              <input className={fieldClass} id="email" name="email" type="email" autoComplete="email" inputMode="email" required maxLength={inquiryLimits.email} value={values.email} onChange={(event) => update("email", event.target.value)} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("email")} />
              {errorText("email")}
            </div>
            <div>
              <label className={labelClass} htmlFor="engagementType">Type of engagement <span className="text-[#B3131B]">*</span></label>
              <select className={fieldClass} id="engagementType" name="engagementType" required value={values.engagementType} onChange={(event) => update("engagementType", event.target.value as typeof values.engagementType)} aria-invalid={Boolean(errors.engagementType)} aria-describedby={describedBy("engagementType")}>
                <option value="">Select a project type</option>
                {engagementTypes.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
              {errorText("engagementType")}
            </div>
            <div>
              <label className={labelClass} htmlFor="phone">Phone number <span className="font-normal text-[#77736f]">(optional)</span></label>
              <input className={fieldClass} id="phone" name="phone" type="tel" autoComplete="tel" maxLength={inquiryLimits.phone} value={values.phone} onChange={(event) => update("phone", event.target.value)} placeholder="Include country code if useful" aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy("phone")} />
              {errorText("phone")}
            </div>
            <div>
              <label className={labelClass} htmlFor="date">Event / project date <span className="font-normal text-[#77736f]">(optional)</span></label>
              <input className={fieldClass} id="date" name="date" type="date" value={values.date} onChange={(event) => update("date", event.target.value)} />
            </div>
            <div>
              <label className={labelClass} htmlFor="location">Location <span className="font-normal text-[#77736f]">(optional)</span></label>
              <input className={fieldClass} id="location" name="location" autoComplete="address-level2" maxLength={inquiryLimits.location} value={values.location} onChange={(event) => update("location", event.target.value)} placeholder="City, country or remote" aria-invalid={Boolean(errors.location)} aria-describedby={describedBy("location")} />
              {errorText("location")}
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="budget">Budget range <span className="font-normal text-[#77736f]">(optional)</span></label>
              <input className={fieldClass} id="budget" name="budget" maxLength={inquiryLimits.budget} value={values.budget} onChange={(event) => update("budget", event.target.value)} placeholder="Your approximate range and currency" aria-invalid={Boolean(errors.budget)} aria-describedby={describedBy("budget")} />
              {errorText("budget")}
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="description">Tell me about the project <span className="text-[#B3131B]">*</span></label>
              <textarea className={`${fieldClass} min-h-40 resize-y`} id="description" name="description" required minLength={20} maxLength={inquiryLimits.description} value={values.description} onChange={(event) => update("description", event.target.value)} placeholder="The idea, the sound, the dates, what you need…" aria-invalid={Boolean(errors.description)} aria-describedby={describedBy("description")} />
              <div className="mt-1.5 flex justify-between gap-4 text-xs text-[#77736f]"><span>{errorText("description")}</span><span>{values.description.length}/{inquiryLimits.description}</span></div>
            </div>
          </div>
          <div className="mt-7 flex flex-col items-start gap-4 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button className="inline-flex min-h-14 w-full items-center justify-center gap-4 bg-[#111111] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#B3131B] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#B3131B] disabled:cursor-wait disabled:opacity-60 sm:w-auto" type="submit" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending…" : "Send project enquiry"}<span aria-hidden="true">→</span>
            </button>
            <p className="max-w-xs text-xs leading-5 text-[#77736f]">Fields marked <span className="text-[#B3131B]">*</span> are required. Delivery is not connected yet, so this form will not transmit your details.</p>
          </div>
          <p className="sr-only" aria-live="polite" role={status === "error" ? "alert" : "status"}>{statusMessage}</p>
          {statusMessage && <p className={`mt-5 border-l-2 px-4 py-3 text-sm leading-6 ${status === "success" ? "border-green-700 bg-green-50 text-green-900" : "border-[#B3131B] bg-red-50 text-[#8f151b]"}`} role={status === "error" ? "alert" : undefined}>{statusMessage}</p>}
        </form>
      </div>
    </section>
  );
}
