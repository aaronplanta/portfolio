import assert from "node:assert/strict";
import test from "node:test";
import { buildContactGmail, buildContactMailto, validateContact } from "../src/lib/contact.ts";
import type { ContactFormData } from "../src/types/portfolio.ts";

const valid: ContactFormData = {
  name: "Jordan Lee",
  email: "jordan@example.com",
  company: "Acme",
  message: "Let's discuss an application developer role.",
};

test("rejects whitespace-only name and message", () => {
  const errors = validateContact({ ...valid, name: " \t", message: "\n " });
  assert.ok(errors.name);
  assert.ok(errors.message);
});

test("rejects malformed email addresses", () => {
  for (const email of ["", "person", "person@", "person@host", "a b@example.com", "a@example.com,", "<a>@example.com", "a@example..com", "a@-example.com"]) {
    assert.ok(validateContact({ ...valid, email }).email, email || "empty email");
  }
});

test("accepts an optional company, trimmed fields, and plus-addressed email", () => {
  assert.deepEqual(validateContact({ ...valid, company: "", email: " jordan+jobs@example.com " }), {});
});

test("email draft preserves unicode and reserved characters without adding headers", () => {
  const uri = buildContactMailto({
    name: " Zoë & Lee ",
    email: " zoe+jobs@example.com ",
    company: " R&D #1 ",
    message: " Hello Aaron!\nBudget: 100% & flexible?\nbcc=unwanted@example.com ",
  }, "hello@example.com");
  const parsed = new URL(uri);
  assert.equal(parsed.protocol, "mailto:");
  assert.equal(parsed.pathname, "hello@example.com");
  assert.equal(parsed.searchParams.get("subject"), "Opportunity at R&D #1 — Zoë & Lee");
  assert.equal(parsed.searchParams.get("body"), "Name: Zoë & Lee\nEmail: zoe+jobs@example.com\nCompany: R&D #1\n\nHello Aaron!\nBudget: 100% & flexible?\nbcc=unwanted@example.com");
  assert.deepEqual([...parsed.searchParams.keys()], ["subject", "body"]);
});

test("email draft uses a useful subject when company is omitted", () => {
  const parsed = new URL(buildContactMailto({ ...valid, company: " " }, "hello@example.com"));
  assert.equal(parsed.searchParams.get("subject"), "Let's connect — Jordan Lee");
  assert.ok(!parsed.searchParams.get("body")?.includes("Company:"));
});

test("webmail draft preserves the recipient, unicode, and reserved characters", () => {
  const parsed = new URL(buildContactGmail({
    name: " Zoë & Lee ",
    email: " zoe+jobs@example.com ",
    company: " R&D #1 ",
    message: " Hello Aaron!\nBudget: 100% & flexible?\nbcc=unwanted@example.com ",
  }, "hello@example.com"));
  assert.equal(parsed.origin, "https://mail.google.com");
  assert.equal(parsed.searchParams.get("view"), "cm");
  assert.equal(parsed.searchParams.get("to"), "hello@example.com");
  assert.equal(parsed.searchParams.get("su"), "Opportunity at R&D #1 — Zoë & Lee");
  assert.equal(parsed.searchParams.get("body"), "Name: Zoë & Lee\nEmail: zoe+jobs@example.com\nCompany: R&D #1\n\nHello Aaron!\nBudget: 100% & flexible?\nbcc=unwanted@example.com");
  assert.equal(parsed.searchParams.has("bcc"), false);
});
