/**
 * Where FormSubmit delivers contact messages until SMTP_USER and SMTP_PASS are set in Vercel.
 * Once they are, api/contact.js sends every message, and this file can be deleted along with
 * sendWithFormSubmit in utils/sendMessage.ts. Until then the address is public in the page's code.
 */
export const CONTACT_INBOX = "omshaurya1@gmail.com";
