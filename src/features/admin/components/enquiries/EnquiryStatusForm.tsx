"use client";

import { useState } from "react";
import { EnquiryStatus } from "../../../../../generated/prisma/enums";
import { updateEnquiryStatus } from "../../actions/update-enquiry-status";
import { enquiryStatusLabels } from "../../utils/enquiry";

export function EnquiryStatusForm({
  enquiryId,
  initialStatus,
}: {
  enquiryId: string;
  initialStatus: EnquiryStatus;
}) {
  const [status, setStatus] = useState(initialStatus);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function saveStatus() {
    setMessage("");
    setError("");
    setIsSaving(true);
    try {
      const result = await updateEnquiryStatus(enquiryId, status);
      if (!result.success) {
        setError(result.message);
        return;
      }
      setMessage(result.message);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The enquiry status could not be updated.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <form
        className="admin-enquiry-status-form"
        onSubmit={(event) => {
          event.preventDefault();
          void saveStatus();
        }}>
        <label htmlFor={`enquiry-status-${enquiryId}`}>Enquiry status</label>
        <select
          id={`enquiry-status-${enquiryId}`}
          value={status}
          onChange={(event) => setStatus(event.target.value as EnquiryStatus)}
          disabled={isSaving}>
          {Object.values(EnquiryStatus).map((value) => (
            <option key={value} value={value}>{enquiryStatusLabels[value]}</option>
          ))}
        </select>
        <button className="admin-button" type="submit" disabled={isSaving || status === initialStatus}>
          {isSaving ? "Saving…" : "Update status"}
        </button>
      </form>
      {message && <p className="admin-form-success" role="status">{message}</p>}
      {error && <p className="admin-form-error" role="alert">{error}</p>}
    </div>
  );
}
