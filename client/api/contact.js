import nodemailer from "nodemailer";

/**
 * Vercel runs this file at /api/contact. It emails contact form messages to the site's inbox.
 * It needs SMTP_USER (a Gmail address) and SMTP_PASS (an app password for it), set in Vercel
 * under Settings, Environment Variables. See SEARCH-LAUNCH.md for the steps.
 */
const REASONS = ["Suggestion", "Error report", "Message"];
const HOUR = 60 * 60 * 1000;
const recent = new Map(); // visitor address to the times of their messages

const text = value => (typeof value === "string" ? value.trim() : "");

function readForm(body) {
  const form = {
    name: text(body?.name).replace(/\s+/g, " "),
    reason: text(body?.reason),
    message: text(body?.message),
    email: text(body?.email),
    phone: text(body?.phone),
  };
  const digits = form.phone.replace(/\D/g, "").length;
  let error;
  if (!form.name || form.name.length > 100) error = "Enter your name, up to 100 characters.";
  else if (!REASONS.includes(form.reason)) error = "Choose what your message is about.";
  else if (!form.message || form.message.length > 5000) error = "Write a message of up to 5,000 characters.";
  else if (form.email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(form.email)) error = "Enter a valid email address.";
  else if (!/^[+\d\s().-]{7,25}$/.test(form.phone) || digits < 7 || digits > 15) error = "Enter a valid phone number.";
  return { form, error };
}

/** Ten messages an hour from one address. Each copy of this function counts for itself. */
function tooMany(visitor) {
  const now = Date.now();
  for (const [key, times] of recent) if (now - times.at(-1) > HOUR) recent.delete(key);
  const times = (recent.get(visitor) ?? []).filter(time => now - time < HOUR);
  if (times.length >= 10) return true;
  recent.set(visitor, [...times, now]);
  return false;
}

/** Browsers always say which site a form was sent from. Only this site may use the form. */
function fromThisSite(req) {
  try {
    return new URL(req.headers.origin).host === req.headers.host;
  } catch {
    return false;
  }
}

function getTransporter() {
  const { SMTP_USER, SMTP_PASS, SMTP_HOST = "smtp.gmail.com", SMTP_PORT = "465" } = process.env;
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    // Google shows app passwords with spaces, which are not part of them.
    auth: { user: SMTP_USER.trim(), pass: SMTP_PASS.replace(/\s/g, "") },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Send the form with POST." });
  }
  if (!fromThisSite(req)) return res.status(403).json({ message: "Use the form on the contact page." });

  let body;
  try {
    body = req.body; // Vercel reads the JSON here, and throws if it is broken
  } catch {
    return res.status(400).json({ message: "The form could not be read." });
  }
  const { form, error } = readForm(body);
  if (error) return res.status(400).json({ message: error });
  // The page sends the message through FormSubmit when it gets this answer.
  if (!process.env.SMTP_USER?.trim() || !process.env.SMTP_PASS?.trim()) {
    return res.status(501).json({ message: "The contact form isn’t set up yet." });
  }
  // Only bots fill in the hidden field. They get the usual answer, so they learn nothing.
  if (text(body.trap)) return res.status(201).json({ message: "Message sent." });
  if (tooMany(req.headers["x-real-ip"] ?? "unknown")) {
    return res.status(429).json({ message: "Too many messages were sent. Please try again in an hour." });
  }

  const { name, reason, message, email, phone } = form;
  try {
    // The email is the only copy, so visitors hear "sent" only once the mail server accepts it.
    // It is plain text, so nothing a visitor types can turn into markup in the inbox.
    await getTransporter().sendMail({
      from: { name: "RupeeUncle website", address: process.env.SMTP_USER.trim() },
      to: process.env.CONTACT_RECEIVER_EMAIL?.trim() || process.env.SMTP_USER.trim(),
      replyTo: { name, address: email },
      subject: `${reason} from ${name} on RupeeUncle`,
      text: `${message}\n\n--\nFrom: ${name}\nAbout: ${reason}\nEmail: ${email}\nPhone: ${phone}\n`,
    });
    return res.status(201).json({ message: "Message sent." });
  } catch (failure) {
    console.error("Contact message not sent:", failure.message);
    return res.status(503).json({ message: "Your message wasn’t sent. It’s still here, so you can try again in a minute." });
  }
}
