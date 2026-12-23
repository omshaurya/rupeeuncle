import { CONTACT_INBOX } from "../config";

export interface ContactMessage {
  name: string;
  reason: string;
  message: string;
  email: string;
  phone: string;
  /** A hidden field that people never see. Messages from bots that fill it in are dropped. */
  trap: string;
}

/** No answer came back. The message may still have been delivered, so sending it again could repeat it. */
export class NoAnswer extends Error {}

const noAnswer = (error: unknown): never => {
  // Offline is a certain failure. Otherwise the message may have left before the answer was lost.
  if (!navigator.onLine) throw error;
  throw new NoAnswer();
};

/** Stands in for api/contact.js until its mail settings are in Vercel. */
async function sendWithFormSubmit({ name, reason, message, email, phone, trap }: ContactMessage) {
  // FormSubmit can take most of a minute to answer, even when it has delivered the message.
  const response = await fetch("https://formsubmit.co/ajax/" + CONTACT_INBOX, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal: AbortSignal.timeout(60000),
    body: JSON.stringify({
      Name: name.trim(), About: reason, Message: message.trim(), email: email.trim(), Phone: phone.trim(),
      _subject: `${reason} from ${name.trim()} on RupeeUncle`, _replyto: email.trim(), _template: "table", _honey: trap,
    }),
  }).catch(noAnswer);
  if (response.status === 429) throw new Error("Too many messages were sent. Wait a few minutes, then try again.");
  if (response.status >= 520 || response.status === 504) throw new NoAnswer();
  // FormSubmit answers 200 even when it refuses, with success as the text "true" or "false".
  const reply = await response.json().catch(error => {
    if (error instanceof DOMException) throw new NoAnswer(); // the time ran out part-way
    return null;
  }) as { success?: string | boolean } | null;
  if (!response.ok || String(reply?.success) !== "true") throw new Error("Your message wasn’t sent. It’s still here, so you can try again in a minute.");
}

/** Sends a message through api/contact.js. Throws with a reason that can be shown to the sender. */
export async function sendMessage(form: ContactMessage) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal: AbortSignal.timeout(45000),
    body: JSON.stringify(form),
  }).catch(noAnswer);
  if (response.status === 201) return;
  if (response.status === 501) return sendWithFormSubmit(form); // not set up yet, so nothing was sent
  if (response.status === 504) throw new NoAnswer();
  const reply = await response.json().catch(() => null) as { message?: string } | null;
  throw new Error(reply?.message ?? "Your message wasn’t sent. It’s still here, so you can try again in a minute.");
}
