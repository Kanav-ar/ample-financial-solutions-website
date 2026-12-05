"use client";

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, LoaderCircle, X } from "lucide-react";

type FormValues = {
  name: string;
  phone: string;
  service: string;
  website: string;
};

type FieldName = "name" | "phone" | "service";
type FormErrors = Partial<Record<FieldName, string>>;
type FormStatus = "idle" | "submitting";

type Toast = {
  type: "success" | "error";
  message: string;
  id: number;
};

const initialValues: FormValues = {
  name: "",
  phone: "",
  service: "",
  website: "",
};

const serviceOptions = [
  { value: "bank-finance", label: "Credit & Banking Advisory" },
  { value: "ibc-nclt", label: "IBC & NCLT Consultancy" },
  { value: "capital-markets", label: "Capital Markets & Fundraising" },
  { value: "taxation", label: "Direct & Indirect Taxation" },
  { value: "compliance", label: "Compliance & Regulatory Advisory" },
  { value: "general", label: "General Enquiry" },
];

function validateField(
  field: FieldName,
  values: FormValues,
): string | undefined {
  switch (field) {
    case "name": {
      const value = values.name.trim();
      if (!value) return "Please enter your full name.";
      if (value.length < 2) {
        return "Your name must contain at least 2 characters.";
      }
      if (value.length > 100) {
        return "Your name cannot exceed 100 characters.";
      }
      return undefined;
    }

    case "phone": {
      const value = values.phone.trim();
      const digits = value.replace(/\D/g, "");

      if (!value) return "Please enter your phone number.";
      if (!/^[+\d().\s-]+$/.test(value) || digits.length < 7 || digits.length > 15) {
        return "Please enter a valid phone number, including your country code if needed.";
      }
      if (value.length > 30) {
        return "Phone number cannot exceed 30 characters.";
      }
      return undefined;
    }

    case "service":
      if (!values.service) return "Please select a service.";
      if (!serviceOptions.some((option) => option.value === values.service)) {
        return "Please select a valid service.";
      }
      return undefined;
  }
}

function validateForm(values: FormValues): FormErrors {
  const fields: FieldName[] = ["name", "phone", "service"];
  const errors: FormErrors = {};

  for (const field of fields) {
    const error = validateField(field, values);
    if (error) errors[field] = error;
  }

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(
    {},
  );
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [toast, setToast] = useState<Toast | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast((current) => (current?.id === toast.id ? null : current));
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [toast]);

  function showToast(type: Toast["type"], message: string) {
    setToast({ type, message, id: Date.now() });
  }

  function updateField<K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function markTouched(field: FieldName) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  const currentErrors = validateForm(values);
  const canSubmit =
    Object.keys(currentErrors).length === 0 && status !== "submitting";

  const inputClassName =
    "mt-2 w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#172b42] outline-none transition focus:ring-2 disabled:cursor-wait disabled:bg-slate-100";

  function fieldClass(field: FieldName) {
    const showError = Boolean(
      (touched[field] || submitted) && currentErrors[field],
    );

    return `${inputClassName} ${
      showError
        ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
        : "border-slate-300 focus:border-[#98713c] focus:ring-[#98713c]/15"
    }`;
  }

  function fieldError(field: FieldName) {
    if (!(touched[field] || submitted)) return null;

    const error = currentErrors[field];
    if (!error) return null;

    return (
      <p id={`${field}-error`} className="mt-1.5 text-sm text-red-600">
        {error}
      </p>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    setSubmitted(true);

    const submittedValues: FormValues = {
      ...values,
      name: values.name.trim(),
      phone: values.phone.trim(),
      service: values.service.trim(),
    };

    setValues(submittedValues);

    const validationErrors = validateForm(submittedValues);
    if (Object.keys(validationErrors).length > 0) {
      showToast(
        "error",
        "Please correct the highlighted fields before submitting.",
      );
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submittedValues),
      });

      const result = (await response.json().catch(() => ({}))) as {
        message?: unknown;
        error?: unknown;
      };

      const serverMessage =
        typeof result.message === "string"
          ? result.message
          : typeof result.error === "string"
            ? result.error
            : undefined;

      if (!response.ok) {
        throw new Error(
          serverMessage ??
            "Your enquiry could not be submitted. Please try again.",
        );
      }

      setValues(initialValues);
      setTouched({});
      setSubmitted(false);

      showToast(
        "success",
        serverMessage ??
          "Your enquiry has been submitted successfully. Thank you.",
      );
    } catch (error) {
      showToast(
        "error",
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again later.",
      );
    } finally {
      setStatus("idle");
    }
  }

  const isSubmitting = status === "submitting";

  return (
    <>
      {mounted &&
        toast &&
        createPortal(
          <div className="pointer-events-none fixed inset-x-0 top-6 z-[10000] flex justify-center px-4">
            <div
              className={`pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-xl border p-4 shadow-xl ${
                toast.type === "success"
                  ? "border-emerald-200 bg-white text-emerald-950"
                  : "border-red-200 bg-white text-red-950"
              }`}
              role={toast.type === "error" ? "alert" : "status"}
              aria-live={toast.type === "error" ? "assertive" : "polite"}
            >
              <span
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg font-bold ${
                  toast.type === "success"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                }`}
                aria-hidden="true"
              >
                {toast.type === "success" ? "✓" : "!"}
              </span>

              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  {toast.type === "success"
                    ? "Enquiry submitted"
                    : "Unable to submit"}
                </p>
                <p className="mt-1 break-words text-sm leading-6 text-slate-600">
                  {toast.message}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setToast(null)}
                className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label="Dismiss notification"
              >
                <X size={18} />
              </button>
            </div>
          </div>,
          document.body,
        )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="text-sm font-medium text-[#172b42]">
              Full name <span aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              onBlur={() => markTouched("name")}
              disabled={isSubmitting}
              required
              maxLength={100}
              autoComplete="name"
              aria-invalid={Boolean((touched.name || submitted) && currentErrors.name)}
              aria-describedby={currentErrors.name && (touched.name || submitted) ? "name-error" : undefined}
              className={fieldClass("name")}
              placeholder="Your full name"
            />
            {fieldError("name")}
          </div>

          <div>
            <label htmlFor="phone" className="text-sm font-medium text-[#172b42]">
              Phone number <span aria-hidden="true">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              onBlur={() => markTouched("phone")}
              disabled={isSubmitting}
              required
              maxLength={30}
              autoComplete="tel"
              inputMode="tel"
              aria-invalid={Boolean((touched.phone || submitted) && currentErrors.phone)}
              aria-describedby={currentErrors.phone && (touched.phone || submitted) ? "phone-error" : undefined}
              className={fieldClass("phone")}
              placeholder="e.g. +91 98765 43210"
            />
            {fieldError("phone")}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="service" className="text-sm font-medium text-[#172b42]">
              Service required <span aria-hidden="true">*</span>
            </label>
            <select
              id="service"
              name="service"
              value={values.service}
              onChange={(event) => updateField("service", event.target.value)}
              onBlur={() => markTouched("service")}
              disabled={isSubmitting}
              required
              aria-invalid={Boolean((touched.service || submitted) && currentErrors.service)}
              aria-describedby={currentErrors.service && (touched.service || submitted) ? "service-error" : undefined}
              className={fieldClass("service")}
            >
              <option value="">Select a service</option>
              {serviceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {fieldError("service")}
          </div>
        </div>

        {/* Honeypot field: hidden from genuine visitors. */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <label htmlFor="website">Leave this field empty</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => updateField("website", event.target.value)}
          />
        </div>

        <p className="mt-5 text-xs leading-5 text-slate-500">
          By submitting this form, you agree that your name and phone number
          may be used to respond to your enquiry. Please do not submit
          confidential documents through this form.
        </p>

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#172b42] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#263f59] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:opacity-80 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="animate-spin" size={17} />
              Submitting...
            </>
          ) : (
            <>
              Submit Enquiry
              <ArrowRight size={17} />
            </>
          )}
        </button>

        <p className="mt-4 text-xs leading-5 text-slate-500">
          Submitting this form does not establish a professional engagement.
          Services remain subject to confirmation by the relevant provider.
        </p>
      </form>
    </>
  );
}
