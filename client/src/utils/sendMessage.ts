import { CONTACT_INBOX } from "../config";

export interface ContactMessage {
  name: string;
  reason: string;
  message: string;
  email: string;
  phone: string;
  /** A hidden field that people never see. FormSubmit drops messages from bots that fill it in. */
  trap: string;
}

/** Sends a message through FormSubmit. Throws with a reason that can be shown to the sender. */
export async function sendMessage({ name, reason, message, email, phone, trap }: ContactMessage) {
  const response = await fetch("https://formsubmit.co/ajax/" + CONTACT_INBOX, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal: AbortSignal.timeout(25000),
    body: JSON.stringify({
      Name: name.trim(),
      About: reason,
      Message: message.trim(),
      email: email.trim(),
      Phone: phone.trim(),
      _subject: `${reason} from ${name.trim()} on RupeeUncle`,
      _replyto: email.trim(),
      _template: "table",
      _honey: trap,
    }),
  });
  if (response.status === 429) throw new Error("Too many messages were sent. Wait a few minutes, then try again.");
  // FormSubmit answers 200 even when it refuses, with success as the text "true" or "false".
  const reply = await response.json().catch(() => null) as { success?: string | boolean; message?: string } | null;
  if (response.ok && String(reply?.success) === "true") return;
  if (/activat/i.test(reply?.message ?? "")) {
    throw new Error("This form is waiting for its owner to confirm it, using the link FormSubmit has emailed them. Please try again later.");
  }
  throw new Error("Your message wasn’t sent. It’s still here, so you can try again in a minute.");
}
