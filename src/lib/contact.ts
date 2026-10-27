import type { ContactErrors, ContactFormData } from "../types/portfolio.ts";

export function validateContact(values: ContactFormData): ContactErrors {
  const errors: ContactErrors = {};

  if (!values.name.trim()) errors.name = "Please enter your name.";
  // A practical HTML-style address: an unquoted local part and valid domain labels.
  // Require a dotted domain for a public recruiter contact address.
  const emailPattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.message.trim()) errors.message = "Tell me a little about the opportunity.";

  return errors;
}

function buildContactDraft(values: ContactFormData) {
  const name = values.name.trim();
  const company = values.company.trim();
  const subject = company ? `Opportunity at ${company} — ${name}` : `Let's connect — ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${values.email.trim()}`,
    ...(company ? [`Company: ${company}`] : []),
    "",
    values.message.trim(),
  ].join("\n");

  return { subject, body };
}

export function buildContactMailto(values: ContactFormData, recipient: string): string {
  const { subject, body } = buildContactDraft(values);
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildContactGmail(values: ContactFormData, recipient: string): string {
  const { subject, body } = buildContactDraft(values);
  const url = new URL("https://mail.google.com/mail/");
  url.search = new URLSearchParams({ view: "cm", fs: "1", to: recipient, su: subject, body }).toString();
  return url.toString();
}
