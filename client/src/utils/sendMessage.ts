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

/** Sends a message through api/contact.js. Throws with a reason that can be shown to the sender. */
export async function sendMessage(form: ContactMessage) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal: AbortSignal.timeout(45000),
    body: JSON.stringify(form),
  }).catch(noAnswer);
  if (response.status === 201) return;
  if (response.status === 504) throw new NoAnswer();
  const reply = await response.json().catch(() => null) as { message?: string } | null;
  throw new Error(reply?.message ?? "Your message wasn’t sent. It’s still here, so you can try again in a minute.");
}
