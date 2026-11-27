"use client";

import { inquiryLimits } from "../schemas/inquirySchema";
import { ArrowRight } from "lucide-react";
import { useInquiryForm } from "../hooks/useInquiryForm";
import { engagementTypes } from "../types/inquiry";

export function InquiryForm() {
  const { values, errors, status, statusMessage, update, handleSubmit } = useInquiryForm();
  const errorText = (field: keyof typeof errors) => errors[field] ? <span id={`${field}-error`} className="form-error">{errors[field]}</span> : null;
  const describedBy = (field: keyof typeof errors) => errors[field] ? `${field}-error` : undefined;

  return (
    <section id="enquiry" className="inquiry-section scroll-mt-24">
      <div className="site-container inquiry-layout">
        <div className="inquiry-intro">
          <p className="eyebrow">Project enquiry</p>
          <h2 className="text-section-heading">Start with the details.</h2>
          <p className="text-body">A few details help shape the conversation. Tell me what you&apos;re planning, and what you&apos;d like the music to do.</p>
          <div className="inquiry-note"><strong>A note on delivery</strong><p>The enquiry form is being prepared, but delivery hasn&apos;t been connected yet. Submissions will not be sent until that&apos;s configured.</p></div>
        </div>

        <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
          <div className="inquiry-form__grid">
            <div><label className="form-label" htmlFor="fullName">Full name <span className="text-accent">*</span></label><input className="form-field" id="fullName" name="fullName" autoComplete="name" required maxLength={inquiryLimits.name} value={values.fullName} onChange={(event) => update("fullName", event.target.value)} placeholder="Your name" aria-invalid={Boolean(errors.fullName)} aria-describedby={describedBy("fullName")} />{errorText("fullName")}</div>
            <div><label className="form-label" htmlFor="email">Email address <span className="text-accent">*</span></label><input className="form-field" id="email" name="email" type="email" autoComplete="email" inputMode="email" required maxLength={inquiryLimits.email} value={values.email} onChange={(event) => update("email", event.target.value)} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("email")} />{errorText("email")}</div>
            <div><label className="form-label" htmlFor="engagementType">Type of engagement <span className="text-accent">*</span></label><select className="form-field" id="engagementType" name="engagementType" required value={values.engagementType} onChange={(event) => update("engagementType", event.target.value as typeof values.engagementType)} aria-invalid={Boolean(errors.engagementType)} aria-describedby={describedBy("engagementType")}><option value="">Select a project type</option>{engagementTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select>{errorText("engagementType")}</div>
            <div><label className="form-label" htmlFor="phone">Phone number <span className="form-help">(optional)</span></label><input className="form-field" id="phone" name="phone" type="tel" autoComplete="tel" maxLength={inquiryLimits.phone} value={values.phone} onChange={(event) => update("phone", event.target.value)} placeholder="Include country code if useful" aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy("phone")} />{errorText("phone")}</div>
            <div><label className="form-label" htmlFor="date">Event / project date <span className="form-help">(optional)</span></label><input className="form-field" id="date" name="date" type="date" value={values.date} onChange={(event) => update("date", event.target.value)} /></div>
            <div><label className="form-label" htmlFor="location">Location <span className="form-help">(optional)</span></label><input className="form-field" id="location" name="location" autoComplete="address-level2" maxLength={inquiryLimits.location} value={values.location} onChange={(event) => update("location", event.target.value)} placeholder="City, country or remote" aria-invalid={Boolean(errors.location)} aria-describedby={describedBy("location")} />{errorText("location")}</div>
            <div className="inquiry-form__wide"><label className="form-label" htmlFor="budget">Budget range <span className="form-help">(optional)</span></label><input className="form-field" id="budget" name="budget" maxLength={inquiryLimits.budget} value={values.budget} onChange={(event) => update("budget", event.target.value)} placeholder="Your approximate range and currency" aria-invalid={Boolean(errors.budget)} aria-describedby={describedBy("budget")} />{errorText("budget")}</div>
            <div className="inquiry-form__wide"><label className="form-label" htmlFor="description">Tell me about the project <span className="text-accent">*</span></label><textarea className="form-field form-field--textarea" id="description" name="description" required minLength={20} maxLength={inquiryLimits.description} value={values.description} onChange={(event) => update("description", event.target.value)} placeholder="The idea, the sound, the dates, what you need…" aria-invalid={Boolean(errors.description)} aria-describedby={describedBy("description")} /><div className="inquiry-form__counter">{errorText("description")}<span>{values.description.length}/{inquiryLimits.description}</span></div></div>
          </div>
          <div className="inquiry-form__footer">
            <button className="button button-primary" type="submit" disabled={status === "submitting"}>{status === "submitting" ? "Sending…" : "Send project enquiry"}<ArrowRight aria-hidden="true" size={16} /></button>
            <p className="form-help">Fields marked <span className="text-accent">*</span> are required. Delivery is not connected yet, so this form will not transmit your details.</p>
          </div>
          <p className="sr-only" aria-live="polite" role={status === "error" ? "alert" : "status"}>{statusMessage}</p>
          {statusMessage && <p className={`form-feedback form-feedback--${status === "success" ? "success" : "error"}`} role={status === "error" ? "alert" : undefined}>{statusMessage}</p>}
        </form>
      </div>
    </section>
  );
}
