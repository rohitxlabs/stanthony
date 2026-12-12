"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

const GRADE_OPTIONS = [
  "Nursery",
  "LKG",
  "UKG",
  "Class I",
  "Class II",
  "Class III",
  "Class IV",
  "Class V",
  "Class VI",
  "Class VII",
  "Class VIII",
  "Class IX",
  "Class X",
  "Class XI",
  "Class XII",
];

interface FormValues {
  parentName: string;
  studentName: string;
  grade: string;
  phone: string;
  email: string;
  message: string;
  _hp_field: string; // Honeypot field
}

interface FormErrors {
  parentName?: string;
  studentName?: string;
  grade?: string;
  phone?: string;
  email?: string;
}

const INITIAL_VALUES: FormValues = {
  parentName: "",
  studentName: "",
  grade: "",
  phone: "",
  email: "",
  message: "",
  _hp_field: "",
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function AdmissionsEnquiryForm({ compact = false }: { compact?: boolean }) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [serverError, setServerError] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.parentName.trim().length < 2) {
      nextErrors.parentName = "Please enter the parent or guardian's full name.";
    }
    if (values.studentName.trim().length < 2) {
      nextErrors.studentName = "Please enter the student's name.";
    }
    if (!values.grade) {
      nextErrors.grade = "Please select the class applying for.";
    }
    const digitsOnly = values.phone.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address or leave this field blank.";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    setServerError("");
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/admission-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FormErrors;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setServerError(
          data?.error ??
            "We could not send your enquiry right now. Please try again or contact the school office."
        );
        setStatus("error");
        return;
      }

      setSuccessMessage(
        data.message ??
          "Thank you! Your enquiry has been sent successfully. Our school team will contact you soon."
      );
      setValues(INITIAL_VALUES);
      setErrors({});
      setStatus("success");
    } catch {
      setServerError(
        "Unable to reach the server. Please check your connection and try submitting again."
      );
      setStatus("error");
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setServerError("");
    setSuccessMessage("");
    setStatus("idle");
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
              Enquiry sent successfully
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-body">
              {successMessage}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 rounded-md bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
            >
              Submit another enquiry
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
      className="rounded-xl border border-cream-border bg-white p-6 sm:p-8 shadow-[0_2px_18px_rgba(16,42,67,0.05)]"
    >
      {/* Anti-spam honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="admission-hp">Leave this field empty</label>
        <input
          id="admission-hp"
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
          className="mb-5 flex items-start gap-2.5 rounded-lg border border-[#E5B8B8] bg-[#FDF4F4] px-4 py-3 text-sm text-[#842029]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4 sm:gap-5`}>
        <div>
          <label htmlFor="parentName" className="block text-xs font-semibold text-ink mb-1.5">
            Parent / Guardian Name <span className="text-[#9E2A2B]">*</span>
          </label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            required
            disabled={isSubmitting}
            value={values.parentName}
            onChange={(e) => setValues({ ...values, parentName: e.target.value })}
            aria-invalid={Boolean(errors.parentName)}
            placeholder="Full name"
            className="w-full rounded-md border border-cream-border bg-cream/35 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-muted/70 focus:border-navy focus:bg-white focus:outline-none disabled:opacity-60"
          />
          {errors.parentName && (
            <p className="mt-1 text-xs text-[#9E2A2B]" role="alert">
              {errors.parentName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="studentName" className="block text-xs font-semibold text-ink mb-1.5">
            Student Name <span className="text-[#9E2A2B]">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            required
            disabled={isSubmitting}
            value={values.studentName}
            onChange={(e) => setValues({ ...values, studentName: e.target.value })}
            aria-invalid={Boolean(errors.studentName)}
            placeholder="Child's full name"
            className="w-full rounded-md border border-cream-border bg-cream/35 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-muted/70 focus:border-navy focus:bg-white focus:outline-none disabled:opacity-60"
          />
          {errors.studentName && (
            <p className="mt-1 text-xs text-[#9E2A2B]" role="alert">
              {errors.studentName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="grade" className="block text-xs font-semibold text-ink mb-1.5">
            Class Applying For <span className="text-[#9E2A2B]">*</span>
          </label>
          <select
            id="grade"
            name="grade"
            required
            disabled={isSubmitting}
            value={values.grade}
            onChange={(e) => setValues({ ...values, grade: e.target.value })}
            aria-invalid={Boolean(errors.grade)}
            className="w-full rounded-md border border-cream-border bg-cream/35 px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:bg-white focus:outline-none disabled:opacity-60"
          >
            <option value="">Select class (Nursery – XII)</option>
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {errors.grade && (
            <p className="mt-1 text-xs text-[#9E2A2B]" role="alert">
              {errors.grade}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-ink mb-1.5">
            Contact Phone Number <span className="text-[#9E2A2B]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            disabled={isSubmitting}
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            placeholder="10-digit mobile number"
            className="w-full rounded-md border border-cream-border bg-cream/35 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-muted/70 focus:border-navy focus:bg-white focus:outline-none disabled:opacity-60"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#9E2A2B]" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="email" className="block text-xs font-semibold text-ink mb-1.5">
            Email Address <span className="text-slate-muted font-normal">(Optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            disabled={isSubmitting}
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            placeholder="parent@example.com"
            className="w-full rounded-md border border-cream-border bg-cream/35 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-muted/70 focus:border-navy focus:bg-white focus:outline-none disabled:opacity-60"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#9E2A2B]" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-xs font-semibold text-ink mb-1.5">
            Questions or Campus Visit Preference{" "}
            <span className="text-slate-muted font-normal">(Optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={compact ? 3 : 4}
            disabled={isSubmitting}
            value={values.message}
            onChange={(e) => setValues({ ...values, message: e.target.value })}
            placeholder="Share any questions regarding admissions, classes, or visiting the Haldibari campus."
            className="w-full rounded-md border border-cream-border bg-cream/35 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-muted/70 focus:border-navy focus:bg-white focus:outline-none disabled:opacity-60"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-slate-muted">
          Admissions open from Nursery to Class XII.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-ink shadow-xs hover:bg-gold-hover transition-colors disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending your enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit enquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
