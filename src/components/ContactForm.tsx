"use client";

import { useState } from "react";
import { FORMSPREE_ENDPOINT, WHATSAPP_URL } from "@/lib/config";

const MESSAGE_LIMIT = 250;

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof Fields, string>>;

const initialFields: Fields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(fields: Fields): FieldErrors {
  const errors: FieldErrors = {};
  if (!fields.name.trim()) errors.name = "Please enter your name.";
  if (!fields.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_RE.test(fields.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!fields.message.trim()) {
    errors.message = "Tell us a little about your team's needs.";
  }
  return errors;
}

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );

  const update =
    (key: keyof Fields) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
      setFields((prev) => ({ ...prev, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(fields);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (res.ok) {
        setStatus("success");
        setFields(initialFields);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-card border border-[#d8dce8] bg-white p-4 text-[16px] text-n900 placeholder:text-placeholder outline-none transition focus:border-n900";

  return (
    <section id="contact" className="bg-white p-5">
      <div className="flex flex-col gap-[72px] rounded-hero bg-teal-bg px-6 py-20 md:px-12 lg:px-[120px] xl:px-[200px]">
        <header className="flex w-full flex-col gap-3 text-center">
          <h2 className="text-[40px] font-bold text-n900 md:text-[60px]">
            Ready to upskill your team?
          </h2>
          <p className="text-[18px] text-n900 md:text-[24px]">
            Tell us about your team and we&apos;ll respond within 1 business day
            with a customised proposal.
          </p>
        </header>

        {status === "success" ? (
          <div
            role="status"
            className="mx-auto max-w-[640px] rounded-card border border-border bg-white p-8 text-center"
          >
            <h3 className="font-heading text-[28px] text-n900">
              Thank you — request received!
            </h3>
            <p className="mt-2 text-[18px] text-n600">
              We&apos;ll get back to you within 1 business day. Prefer to chat
              now?{" "}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#303135] underline"
              >
                Message us on WhatsApp
              </a>
              .
            </p>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit}
            className="flex w-full flex-col items-center gap-10"
          >
            <div className="flex w-full flex-col gap-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Field
                  id="name"
                  label="Full Name"
                  placeholder="e.g. Raymond Goh"
                  value={fields.name}
                  onChange={update("name")}
                  error={errors.name}
                  inputClass={inputClass}
                  required
                />
                <Field
                  id="company"
                  label="Company"
                  placeholder="e.g. XYZ Sdn Bhd"
                  value={fields.company}
                  onChange={update("company")}
                  inputClass={inputClass}
                />
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <Field
                  id="email"
                  type="email"
                  label="Email"
                  placeholder="raymondgoh@gmail.com"
                  value={fields.email}
                  onChange={update("email")}
                  error={errors.email}
                  inputClass={inputClass}
                  required
                />
                <Field
                  id="phone"
                  type="tel"
                  label="Phone"
                  placeholder="+601234567"
                  value={fields.phone}
                  onChange={update("phone")}
                  inputClass={inputClass}
                />
              </div>

              <div className="flex flex-col gap-4">
                <label
                  htmlFor="message"
                  className="text-[20px] font-bold text-n900"
                >
                  Message/training needs
                </label>
                <textarea
                  id="message"
                  name="message"
                  maxLength={MESSAGE_LIMIT}
                  value={fields.message}
                  onChange={update("message")}
                  placeholder="Team size, industry, topics you'd like covered..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : "message-counter"
                  }
                  className={`${inputClass} max-h-[176px] min-h-[100px] resize-y`}
                />
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-red-600">
                    {errors.message && (
                      <span id="message-error">{errors.message}</span>
                    )}
                  </span>
                  <span id="message-counter" className="text-[12px] text-n600">
                    {fields.message.length}/{MESSAGE_LIMIT}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              {status === "error" && (
                <p role="alert" className="text-[16px] text-red-600">
                  Something went wrong sending your request. Please try again or
                  message us on WhatsApp.
                </p>
              )}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="flex items-center gap-2 rounded-pill bg-n900 px-5 py-2.5 text-[24px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status === "submitting"
                  ? "Sending…"
                  : "Send request to Actomate"}
                <span aria-hidden="true">→</span>
              </button>
              <p className="text-[20px] text-n600">
                Prefer to chat?{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer text-[#303135] underline"
                >
                  Message us on WhatsApp
                </a>{" "}
                instead.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

type FieldProps = {
  id: keyof Fields;
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  inputClass: string;
  type?: string;
  error?: string;
  required?: boolean;
};

function Field({
  id,
  label,
  placeholder,
  value,
  onChange,
  inputClass,
  type = "text",
  error,
  required,
}: FieldProps) {
  return (
    <div className="flex flex-col gap-4">
      <label htmlFor={id} className="text-[20px] font-bold text-n900">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass}
      />
      {error && (
        <span id={`${id}-error`} className="text-[12px] text-red-600">
          {error}
        </span>
      )}
    </div>
  );
}
