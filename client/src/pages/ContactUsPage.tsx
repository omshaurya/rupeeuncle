import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Check } from "lucide-react";
import { NoAnswer, sendMessage } from "../utils/sendMessage";
import { UncleMark } from "../components/brand/Logo";
import PageBand from "../components/ui/PageBand";
import { useSeo } from "../hooks/useSeo";

const EMPTY = { name: "", reason: "", message: "", email: "", phone: "", trap: "" };
type Form = typeof EMPTY;
type Errors = Partial<Record<keyof Form, string>>;

const REASONS = [
  { value: "Suggestion", label: "Suggest something" },
  { value: "Error report", label: "Report an error" },
  { value: "Message", label: "Get in touch" },
];

function validate(form: Form): Errors {
  const errors: Errors = {};
  const digits = form.phone.replace(/\D/g, "").length;
  if (!form.name.trim()) errors.name = "Enter your name.";
  if (!form.reason) errors.reason = "Choose one.";
  if (!form.message.trim()) errors.message = "Write your message.";
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(form.email.trim())) errors.email = "Enter your email address, like name@example.com.";
  if (!/^[+\d\s().-]{7,25}$/.test(form.phone.trim()) || digits < 7 || digits > 15) errors.phone = "Enter your phone number, like 98765 43210.";
  return errors;
}

/** One numbered question. The number turns into a tick once it has been answered. */
function Question({ number, title, done, children }: { number: number; title: string; done: boolean; children: ReactNode }) {
  return (
    <fieldset className="relative min-w-0 pb-12 pl-14 sm:pl-20">
      <span aria-hidden="true" className="absolute bottom-0 left-[1.1875rem] top-0 w-0.5 bg-rule sm:left-[1.4375rem]">
        <span className={`block h-full origin-top bg-ink transition-transform duration-500 ${done ? "" : "scale-y-0"}`} />
      </span>
      <span aria-hidden="true" className={`absolute left-0 top-0 grid size-10 place-items-center rounded-full border-2 border-ink text-lg font-extrabold transition-colors duration-300 sm:size-12 sm:text-xl ${done ? "bg-ink text-paper" : "bg-brand text-on-brand"}`}>
        {done ? <Check size={22} strokeWidth={3} className="tick" /> : number}
      </span>
      <legend className="float-left mb-4 w-full pt-1 text-2xl font-extrabold leading-tight sm:text-3xl">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

export default function ContactUsPage() {
  useSeo({
    title: "Contact Us: Suggestions and Errors",
    description: "Suggest a calculator, report an error or ask a question. The RupeeUncle contact form has three short questions, and we reply by email.",
    canonicalPath: "/contact-us",
  });

  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "unconfirmed">("idle");
  const [slow, setSlow] = useState(false);
  const [failure, setFailure] = useState("");
  const [sentTo, setSentTo] = useState("");
  const formElement = useRef<HTMLFormElement>(null);
  const sentHeading = useRef<HTMLHeadingElement>(null);
  const missing = validate(form);

  useEffect(() => {
    if (status !== "sent" && status !== "unconfirmed") return;
    // The confirmation is much shorter than the form, so bring it to the middle of the screen.
    sentHeading.current?.focus({ preventScroll: true });
    sentHeading.current?.parentElement?.scrollIntoView({ block: "center" });
  }, [status]);

  useEffect(() => {
    if (status !== "sending") return;
    const timer = setTimeout(() => setSlow(true), 6000);
    return () => { clearTimeout(timer); setSlow(false); };
  }, [status]);

  const set = (key: keyof Form, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };
  const bind = (key: keyof Form) => ({
    id: key,
    name: key,
    value: form[key],
    required: true,
    className: "field",
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? key + "-error" : undefined,
    onChange: (event: { target: { value: string } }) => set(key, event.target.value),
  });
  const problem = (key: keyof Form) => errors[key] && <p id={key + "-error"} className="mt-1.5 font-semibold text-loss">{errors[key]}</p>;

  async function send(event: FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    setFailure("");
    setErrors(missing);
    const first = Object.keys(missing)[0];
    if (first) {
      formElement.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await sendMessage(form);
      setSentTo(form.email.trim());
      setForm(EMPTY);
      setStatus("sent");
    } catch (error) {
      if (error instanceof NoAnswer) {
        setStatus("unconfirmed");
        return;
      }
      // A dropped connection has a technical message, so only show the ones written for people.
      const known = error instanceof Error && error.constructor === Error;
      setFailure(known ? error.message : "Your message wasn’t sent. It’s still here, so check your connection and try again.");
      setStatus("idle");
    }
  }

  return (
    <>
      <PageBand title="Contact us" category="banking" intro="Three quick questions, and your message is on its way." />
      <div className="wrap pt-12">
        <div className="max-w-2xl">
          {status === "sent" ? (
            <div className="rounded bg-tint p-6 sm:p-10">
              <div className="relative w-fit">
                <UncleMark className="coin-in size-20" />
                <span aria-hidden="true" className="absolute -bottom-1 -right-3 grid size-10 place-items-center rounded-full border-2 border-paper bg-ink text-paper">
                  <Check size={22} strokeWidth={3} className="tick" />
                </span>
              </div>
              <h2 ref={sentHeading} tabIndex={-1} className="mt-5 text-3xl font-extrabold outline-none sm:text-4xl">Message sent successfully</h2>
              <p className="mt-2 text-lg">Thank you for writing to us. We’ll reply to <strong className="[overflow-wrap:anywhere]">{sentTo}</strong>.</p>
              <button onClick={() => setStatus("idle")} className="btn-secondary mt-6">Send another message</button>
            </div>
          ) : status === "unconfirmed" ? (
            <div className="rounded bg-tint p-6 sm:p-10">
              <h2 ref={sentHeading} tabIndex={-1} className="text-3xl font-extrabold outline-none sm:text-4xl">We couldn’t confirm that your message arrived</h2>
              <p className="mt-2 text-lg">Our email service didn’t answer in time. Your message may have reached us already, so please wait a day for a reply before you send it again.</p>
              <button onClick={() => setStatus("idle")} className="btn-secondary mt-6">Go back to my message</button>
            </div>
          ) : (
            <form ref={formElement} onSubmit={send} noValidate>
              <Question number={1} title="Who are you?" done={!missing.name}>
                <label htmlFor="name" className="mb-1.5 block font-semibold">Your name</label>
                <input {...bind("name")} maxLength={100} autoComplete="name" />
                {problem("name")}
              </Question>

              <Question number={2} title="What would you like to say?" done={!missing.reason && !missing.message}>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="What is it about?" aria-describedby={errors.reason ? "reason-error" : undefined}>
                  {REASONS.map(({ value, label }) => (
                    <label key={value} className="flex min-h-11 cursor-pointer items-center rounded border border-ink px-4 font-semibold transition-colors hover:bg-tint has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-link">
                      <input type="radio" name="reason" value={value} checked={form.reason === value} onChange={() => set("reason", value)} className="sr-only" />
                      {label}
                    </label>
                  ))}
                </div>
                {problem("reason")}
                <label htmlFor="message" className="mb-1.5 mt-5 block font-semibold">Your message</label>
                <textarea {...bind("message")} rows={5} maxLength={5000} />
                {problem("message")}
              </Question>

              <Question number={3} title="How can we reach you?" done={!missing.email && !missing.phone}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="mb-1.5 block font-semibold">Email</label>
                    <input {...bind("email")} type="email" inputMode="email" maxLength={254} autoComplete="email" />
                    {problem("email")}
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block font-semibold">Phone number</label>
                    <input {...bind("phone")} type="tel" inputMode="tel" maxLength={25} autoComplete="tel" />
                    {problem("phone")}
                  </div>
                </div>
              </Question>

              <div className="hidden" aria-hidden="true">
                <input name="trap" tabIndex={-1} autoComplete="off" value={form.trap} onChange={event => set("trap", event.target.value)} />
              </div>

              <div className="pl-14 sm:pl-20">
                {failure && <p role="alert" className="mb-5 rounded border border-loss p-4 font-semibold text-loss">{failure}</p>}
                <button type="submit" disabled={status === "sending"} className="btn-primary min-h-14 w-full px-10 text-lg sm:w-auto">
                  {status === "sending" ? "Sending…" : "Submit"}
                </button>
                <p role="status" className="mt-3 text-muted">{slow && "Still sending. This can take up to a minute, so please keep this page open."}</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
