export const REASONS = { suggestion: "Suggestion", error: "Error report", contact: "Contact" };

const text = (value) => (typeof value === "string" ? value.trim() : "");

/** Checks the three answers. Returns either the cleaned form or an error to show the visitor. */
export function readContactForm(body) {
  const form = {
    name: text(body?.name).replace(/\s+/g, " "),
    reason: text(body?.reason),
    message: text(body?.message),
    email: text(body?.email),
    phone: text(body?.phone),
  };
  const digits = form.phone.replace(/\D/g, "").length;
  let error;
  if (!form.name || form.name.length > 100) error = "Enter your name, up to 100 characters";
  else if (!Object.hasOwn(REASONS, form.reason)) error = "Choose what your message is about";
  else if (!form.message || form.message.length > 5000) error = "Write a message of up to 5,000 characters";
  else if (form.email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(form.email)) error = "Enter a valid email address";
  else if (!/^[+\d\s().-]{7,25}$/.test(form.phone) || digits < 7 || digits > 15) error = "Enter a valid phone number";
  return error ? { error } : { form };
}
