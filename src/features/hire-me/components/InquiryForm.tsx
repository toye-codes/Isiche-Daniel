"use client";

import Image from "next/image";
import { inquiryLimits } from "../schemas/inquirySchema";
import { ArrowRight } from "lucide-react";
import { useInquiryForm } from "../hooks/useInquiryForm";
import { engagementTypes } from "../types/inquiry";

import clout_talk_concert from "@/images/profile/clout_talk_concert.jpeg";

export function InquiryForm() {
  const { values, errors, status, statusMessage, update, handleSubmit } =
    useInquiryForm();

  const errorText = (field: keyof typeof errors) =>
    errors[field] ? (
      <span id={`${field}-error`} className="form-error">
        {errors[field]}
      </span>
    ) : null;

  const describedBy = (field: keyof typeof errors) =>
    errors[field] ? `${field}-error` : undefined;

  return (
    <section
      id="enquiry"
      className="relative isolate scroll-mt-24 overflow-hidden py-section">
      {/* Background image */}
      <Image
        src={clout_talk_concert}
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="scale-110 object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="site-container relative z-10 grid items-start gap-10 min-[761px]:gap-12 min-[981px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="min-[981px]:sticky min-[981px]:top-28">
          <p className="eyebrow text-white/75">Project enquiry</p>

          <h2 className="text-section-heading m-0 max-w-[10ch] text-white">
            Start with the details.
          </h2>

          <p className="text-body m-0 mt-5 max-w-[32rem] text-white/75">
            A few details help shape the conversation. Tell me what you&apos;re
            planning, and what you&apos;d like the music to do.
          </p>

          <div className="mt-8 max-w-[30rem] border-t border-white/25 pt-4 text-small leading-relaxed text-white/70">
            <strong className="text-white">A note on delivery</strong>
            <p className="mt-2 mb-0">
              Your enquiry is saved securely, and a notification is sent to the
              studio.
            </p>
          </div>
        </div>

        <form
          className="min-w-0 rounded border border-border bg-surface p-6 sm:p-8"
          onSubmit={handleSubmit}
          noValidate>
          <div className="grid gap-x-6 gap-y-5 min-[421px]:grid-cols-2">
            <div>
              <label className="form-label" htmlFor="fullName">
                Full name <span className="text-accent">*</span>
              </label>
              <input
                className="form-field"
                id="fullName"
                name="fullName"
                autoComplete="name"
                required
                maxLength={inquiryLimits.name}
                value={values.fullName}
                onChange={(event) => update("fullName", event.target.value)}
                placeholder="Your name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={describedBy("fullName")}
              />
              {errorText("fullName")}
            </div>

            <div>
              <label className="form-label" htmlFor="email">
                Email address <span className="text-accent">*</span>
              </label>
              <input
                className="form-field"
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                maxLength={inquiryLimits.email}
                value={values.email}
                onChange={(event) => update("email", event.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={describedBy("email")}
              />
              {errorText("email")}
            </div>

            <div>
              <label className="form-label" htmlFor="engagementType">
                Type of engagement <span className="text-accent">*</span>
              </label>
              <select
                className="form-field"
                id="engagementType"
                name="engagementType"
                required
                value={values.engagementType}
                onChange={(event) =>
                  update(
                    "engagementType",
                    event.target.value as typeof values.engagementType,
                  )
                }
                aria-invalid={Boolean(errors.engagementType)}
                aria-describedby={describedBy("engagementType")}>
                <option value="">Select a project type</option>
                {engagementTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errorText("engagementType")}
            </div>

            <div>
              <label className="form-label" htmlFor="phone">
                Phone number <span className="form-help">(optional)</span>
              </label>
              <input
                className="form-field"
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={inquiryLimits.phone}
                value={values.phone}
                onChange={(event) => update("phone", event.target.value)}
                placeholder="Include country code if useful"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={describedBy("phone")}
              />
              {errorText("phone")}
            </div>

            <div>
              <label className="form-label" htmlFor="date">
                Event / project date{" "}
                <span className="form-help">(optional)</span>
              </label>
              <input
                className="form-field"
                id="date"
                name="date"
                type="date"
                value={values.date}
                onChange={(event) => update("date", event.target.value)}
              />
            </div>

            <div>
              <label className="form-label" htmlFor="location">
                Location <span className="form-help">(optional)</span>
              </label>
              <input
                className="form-field"
                id="location"
                name="location"
                autoComplete="address-level2"
                maxLength={inquiryLimits.location}
                value={values.location}
                onChange={(event) => update("location", event.target.value)}
                placeholder="City, country or remote"
                aria-invalid={Boolean(errors.location)}
                aria-describedby={describedBy("location")}
              />
              {errorText("location")}
            </div>

            <div className="min-[421px]:col-span-2">
              <label className="form-label" htmlFor="budget">
                Budget range <span className="form-help">(optional)</span>
              </label>
              <input
                className="form-field"
                id="budget"
                name="budget"
                maxLength={inquiryLimits.budget}
                value={values.budget}
                onChange={(event) => update("budget", event.target.value)}
                placeholder="Your approximate range and currency"
                aria-invalid={Boolean(errors.budget)}
                aria-describedby={describedBy("budget")}
              />
              {errorText("budget")}
            </div>

            <div className="min-[421px]:col-span-2">
              <label className="form-label" htmlFor="description">
                Tell me about the project <span className="text-accent">*</span>
              </label>
              <textarea
                className="form-field form-field--textarea"
                id="description"
                name="description"
                required
                minLength={20}
                maxLength={inquiryLimits.description}
                value={values.description}
                onChange={(event) => update("description", event.target.value)}
                placeholder="The idea, the sound, the dates, what you need..."
                aria-invalid={Boolean(errors.description)}
                aria-describedby={describedBy("description")}
              />
              <div className="mt-2 flex items-start justify-between gap-4 text-label text-muted-foreground">
                {errorText("description")}
                <span>
                  {values.description.length}/{inquiryLimits.description}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-stretch justify-between gap-5 border-t border-border pt-5 min-[421px]:flex-row min-[421px]:items-center">
            <button type="submit" disabled={status === "submitting"}>
              <span className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-black px-6 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#B66A3C] disabled:cursor-not-allowed disabled:opacity-50 min-[421px]:w-auto">
                {status === "submitting"
                  ? "Sending..."
                  : "Send project enquiry"}
                <ArrowRight aria-hidden="true" size={16} />
              </span>
            </button>

            <p className="form-help max-w-[22rem]">
              Fields marked <span className="text-accent">*</span> are required.
            </p>
          </div>

          <p
            className="sr-only"
            aria-live="polite"
            role={status === "error" ? "alert" : "status"}>
            {statusMessage}
          </p>

          {statusMessage && (
            <p
              className={`form-feedback form-feedback--${status === "success" ? "success" : "error"}`}
              role={status === "error" ? "alert" : undefined}>
              {statusMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
