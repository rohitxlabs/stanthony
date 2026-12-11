"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

interface ContactValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  _hp_field: string; // Honeypot field
}

interface ContactErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const INITIAL: ContactValues = {
  name: "",
  email: "",
  phone: "",
  subject: "Campus Visit Request",
  message: "",
  _hp_field: "",
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(INITIAL);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [serverError, setServerError] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");

  const validate = (): ContactErrors => {
    const nextErrors: ContactErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (values.phone.trim()) {
      const digits = values.phone.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) {
        nextErrors.phone = "Please enter a valid phone number or leave this field blank.";
      }
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = "Please write a brief message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    setServerError("");
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: ContactErrors;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setServerError(
          data?.error ??
            "We could not send your message right now. Please try again or contact the school office."
        );
        setStatus("error");
        return;
      }

      setSuccessMessage(
        data.message ??
          "Thank you! Your enquiry has been sent successfully. Our school team will contact you soon."
      );
      setValues(INITIAL);
      setErrors({});
      setStatus("success");
    } catch {
      setServerError(
        "Unable to reach the server. Please check your connection and try sending again."
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-[#C6DFD2] bg-[#F3FAF6] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-[#1E6B47] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-xl font-medium text-ink">
              Message sent successfully
            </h3>
            <p className="mt-2 text-sm text-slate-body leading-relaxed">
              {successMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                setValues(INITIAL);
                setErrors({});
                setServerError("");
                setSuccessMessage("");
                setStatus("idle");
              }}
              className="mt-5 rounded-md bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-cream-border bg-white p-6 sm:p-8 shadow-[0_2px_18px_rgba(16,42,67,0.05)] space-y-5"
    >
      {/* Anti-spam honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-hp">Leave this field empty</label>
        <input
          id="contact-hp"
          name="_hp_field"
          type="text"
          tabIndex={-1}
          autoComplete="new-password"
          data-lpignore="true"
          data-form-type="other"
          value={values._hp_field}
          onChange={(e) => setValues({ ...values, _hp_field: e.target.value })}
        />
      </div>

      {status === "error" && serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-[#E5B8B8] bg-[#FDF4F4] px-4 py-3 text-sm text-[#842029]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div>
        <label htmlFor="contact-name" className="block text-xs font-semibold text-ink mb-1.5">
          Your Name <span className="text-[#9E2A2B]">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          disabled={isSubmitting}
          value={values.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })}
          aria-invalid={Boolean(errors.name)}
          placeholder="Full name"
          className="w-full rounded-md border border-cream-border bg-cream/35 px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:bg-white focus:outline-none disabled:opacity-60"
        />
        {errors.name && (
          <p className="mt-1 text-xs text-[#9E2A2B]" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-ink mb-1.5">
            Email Address <span className="text-[#9E2A2B]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            disabled={isSubmitting}
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            placeholder="you@example.com"
            className="w-full rounded-md border border-cream-border bg-cream/35 px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:bg-white focus:outline-none disabled:opacity-60"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#9E2A2B]" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-ink mb-1.5">
            Phone Number <span className="text-slate-muted font-normal">(Optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            disabled={isSubmitting}
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            placeholder="10-digit mobile number"
            className="w-full rounded-md border border-cream-border bg-cream/35 px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:bg-white focus:outline-none disabled:opacity-60"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#9E2A2B]" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-semibold text-ink mb-1.5">
          Topic
        </label>
        <select
          id="contact-subject"
          name="subject"
          disabled={isSubmitting}
          value={values.subject}
          onChange={(e) => setValues({ ...values, subject: e.target.value })}
          className="w-full rounded-md border border-cream-border bg-cream/35 px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:bg-white focus:outline-none disabled:opacity-60"
        >
          <option value="Campus Visit Request">Campus Visit Request</option>
          <option value="Admissions Information">Admissions Information</option>
          <option value="Academic Enquiry">Academic Enquiry</option>
          <option value="General Office Enquiry">General Office Enquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-ink mb-1.5">
          Message <span className="text-[#9E2A2B]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          disabled={isSubmitting}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          placeholder="How can our school office assist your family?"
          className="w-full rounded-md border border-cream-border bg-cream/35 px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:bg-white focus:outline-none disabled:opacity-60"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#9E2A2B]" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-ink shadow-xs hover:bg-gold-hover transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending your message...</span>
          </>
        ) : (
          <>
            <span>Send message</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
