import nodemailer from "nodemailer";
import { REASONS } from "./contact.js";

let transporter;

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("Set SMTP_HOST, SMTP_USER and SMTP_PASS to receive contact messages");
  }
  transporter ??= nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });
  return transporter;
}

/** Plain text on purpose: nothing a visitor types can turn into markup in the inbox. */
export async function sendContactMessage({ name, reason, message, email, phone }) {
  await getTransporter().sendMail({
    from: { name: "RupeeUncle website", address: process.env.SMTP_USER },
    to: process.env.CONTACT_RECEIVER_EMAIL || process.env.SMTP_USER,
    replyTo: { name, address: email },
    subject: `${REASONS[reason]} from ${name}`,
    text: `${message}\n\n--\nFrom: ${name}\nAbout: ${REASONS[reason]}\nEmail: ${email}\nPhone: ${phone}\n`,
  });
}
