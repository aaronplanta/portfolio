"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { buildContactGmail, buildContactMailto, validateContact } from "@/lib/contact";
import type { ContactErrors, ContactFormData, ContactStatus } from "@/types/portfolio";

const initialValues: ContactFormData = { name: "", email: "", company: "", message: "" };

interface ContactFormProps {
  email: string;
}

export function ContactForm({ email }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormData>(initialValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<ContactStatus>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  function handleChange(field: keyof ContactFormData) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
      const value = event.target.value;
      setValues((previous) => ({ ...previous, [field]: value }));
      setErrors((previous) => ({ ...previous, [field]: undefined }));
      setStatus("idle");
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    const firstInvalid = (Object.keys(nextErrors) as (keyof ContactFormData)[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus("draft-ready");
    window.open(buildContactGmail(values, email), "_blank", "noopener,noreferrer");
  }

  function errorAttributes(field: keyof ContactFormData) {
    return {
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `${field}-error` : undefined,
    } as const;
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="contact-form" aria-label="Recruiter contact form">
      <div className="mb-7 flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold tracking-tight">Tell me what you have in mind.</h3>
        <Mail size={19} className="shrink-0 text-muted" aria-hidden="true" />
      </div>
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name">Name <span className="text-accent" aria-hidden="true">*</span></label>
          <input id="name" name="name" autoComplete="name" placeholder="John Doe" required maxLength={100} value={values.name} onChange={handleChange("name")} {...errorAttributes("name")} />
          {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email">Email <span className="text-accent" aria-hidden="true">*</span></label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="john@email.com" required maxLength={254} value={values.email} onChange={handleChange("email")} {...errorAttributes("email")} />
          {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="company">Company <span className="label-optional">(optional)</span></label>
          <input id="company" name="company" autoComplete="organization" placeholder="John Doe's Company" maxLength={150} value={values.company} onChange={handleChange("company")} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message">Message <span className="text-accent" aria-hidden="true">*</span></label>
          <textarea id="message" name="message" placeholder="Would love to hear more about what you’re looking for!" rows={4} required maxLength={3000} value={values.message} onChange={handleChange("message")} {...errorAttributes("message")} />
          {errors.message && <p id="message-error" className="field-error">{errors.message}</p>}
        </div>
      </div>
      <button type="submit" className="button-primary mt-6 w-full justify-between">Let’s connect <ArrowUpRight size={20} aria-hidden="true" /></button>
      <p className="mt-3 text-center text-xs leading-relaxed text-muted">Opens Gmail in a new tab. Sign in and send the draft to finish.</p>
      <div role="status" aria-live="polite" aria-atomic="true">
        {status === "draft-ready" && (
          <div className="form-status">
            <Check size={18} className="shrink-0 text-accent" aria-hidden="true" />
            <p>Your draft is ready. Send it from Gmail to finish. If no tab opened, <a href={buildContactGmail(values, email)} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">open Gmail again</a>, or <a href={buildContactMailto(values, email)} className="text-accent underline underline-offset-4">use your email app</a> to contact {email}. Your message is still here.</p>
          </div>
        )}
      </div>
    </form>
  );
}
