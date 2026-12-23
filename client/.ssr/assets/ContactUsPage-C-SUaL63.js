import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { j as UncleMark, l as useSeo } from "../prerender.js";
import { t as PageBand } from "./PageBand-wThz5MjH.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/config.ts
/**
* Where FormSubmit (formsubmit.co) delivers contact form messages. This is public: anyone can
* read it in the page's code. After you confirm the form, FormSubmit emails you a random name
* that stands for the address. Put that name here instead to keep the address private.
*/
var CONTACT_INBOX = "omshaurya1@gmail.com";
// src/utils/sendMessage.ts
/** Sends a message through FormSubmit. Throws with a reason that can be shown to the sender. */
async function sendMessage({ name, reason, message, email, phone, trap }) {
	const response = await fetch("https://formsubmit.co/ajax/" + CONTACT_INBOX, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json"
		},
		signal: AbortSignal.timeout(25e3),
		body: JSON.stringify({
			Name: name.trim(),
			About: reason,
			Message: message.trim(),
			email: email.trim(),
			Phone: phone.trim(),
			_subject: `${reason} from ${name.trim()} on RupeeUncle`,
			_replyto: email.trim(),
			_template: "table",
			_honey: trap
		})
	});
	if (response.status === 429) throw new Error("Too many messages were sent. Wait a few minutes, then try again.");
	const reply = await response.json().catch(() => null);
	if (response.ok && String(reply?.success) === "true") return;
	if (/activat/i.test(reply?.message ?? "")) throw new Error("This form is waiting for its owner to confirm it, using the link FormSubmit has emailed them. Please try again later.");
	throw new Error("Your message wasn’t sent. It’s still here, so you can try again in a minute.");
}
// src/pages/ContactUsPage.tsx
var EMPTY = {
	name: "",
	reason: "",
	message: "",
	email: "",
	phone: "",
	trap: ""
};
var REASONS = [
	{
		value: "Suggestion",
		label: "Suggest something"
	},
	{
		value: "Error report",
		label: "Report an error"
	},
	{
		value: "Message",
		label: "Get in touch"
	}
];
function validate(form) {
	const errors = {};
	const digits = form.phone.replace(/\D/g, "").length;
	if (!form.name.trim()) errors.name = "Enter your name.";
	if (!form.reason) errors.reason = "Choose one.";
	if (!form.message.trim()) errors.message = "Write your message.";
	if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(form.email.trim())) errors.email = "Enter your email address, like name@example.com.";
	if (!/^[+\d\s().-]{7,25}$/.test(form.phone.trim()) || digits < 7 || digits > 15) errors.phone = "Enter your phone number, like 98765 43210.";
	return errors;
}
/** One numbered question. The number turns into a tick once it has been answered. */
function Question({ number, title, done, children }) {
	return /* @__PURE__ */ jsxs("fieldset", {
		className: "relative min-w-0 pb-12 pl-14 sm:pl-20",
		children: [
			/* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				className: "absolute bottom-0 left-[1.1875rem] top-0 w-0.5 bg-rule sm:left-[1.4375rem]",
				children: /* @__PURE__ */ jsx("span", { className: `block h-full origin-top bg-ink transition-transform duration-500 ${done ? "" : "scale-y-0"}` })
			}),
			/* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				className: `absolute left-0 top-0 grid size-10 place-items-center rounded-full border-2 border-ink text-lg font-extrabold transition-colors duration-300 sm:size-12 sm:text-xl ${done ? "bg-ink text-paper" : "bg-brand text-on-brand"}`,
				children: done ? /* @__PURE__ */ jsx(Check, {
					size: 22,
					strokeWidth: 3,
					className: "tick"
				}) : number
			}),
			/* @__PURE__ */ jsx("legend", {
				className: "float-left mb-4 w-full pt-1 text-2xl font-extrabold leading-tight sm:text-3xl",
				children: title
			}),
			/* @__PURE__ */ jsx("div", {
				className: "clear-both",
				children
			})
		]
	});
}
function ContactUsPage() {
	useSeo({
		title: "Contact Us: Suggestions and Errors",
		description: "Suggest a calculator, report an error or ask a question. The RupeeUncle contact form has three short questions, and we reply by email.",
		canonicalPath: "/contact-us"
	});
	const [form, setForm] = useState(EMPTY);
	const [errors, setErrors] = useState({});
	const [status, setStatus] = useState("idle");
	const [failure, setFailure] = useState("");
	const [sentTo, setSentTo] = useState("");
	const formElement = useRef(null);
	const sentHeading = useRef(null);
	const missing = validate(form);
	useEffect(() => {
		if (status === "sent") sentHeading.current?.focus();
	}, [status]);
	const set = (key, value) => {
		setForm((prev) => ({
			...prev,
			[key]: value
		}));
		setErrors((prev) => ({
			...prev,
			[key]: void 0
		}));
	};
	const bind = (key) => ({
		id: key,
		name: key,
		value: form[key],
		required: true,
		className: "field",
		"aria-invalid": !!errors[key],
		"aria-describedby": errors[key] ? key + "-error" : void 0,
		onChange: (event) => set(key, event.target.value)
	});
	const problem = (key) => errors[key] && /* @__PURE__ */ jsx("p", {
		id: key + "-error",
		className: "mt-1.5 font-semibold text-loss",
		children: errors[key]
	});
	async function send(event) {
		event.preventDefault();
		if (status === "sending") return;
		setFailure("");
		setErrors(missing);
		const first = Object.keys(missing)[0];
		if (first) {
			formElement.current?.querySelector(`[name="${first}"]`)?.focus();
			return;
		}
		setStatus("sending");
		try {
			await sendMessage(form);
			setSentTo(form.email.trim());
			setForm(EMPTY);
			setStatus("sent");
		} catch (error) {
			const known = error instanceof Error && error.constructor === Error;
			setFailure(known ? error.message : "Your message wasn’t sent. It’s still here, so check your connection and try again.");
			setStatus("idle");
		}
	}
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageBand, {
		title: "Contact us",
		category: "banking",
		intro: "Three quick questions, and your message is on its way."
	}), /* @__PURE__ */ jsx("div", {
		className: "wrap pt-12",
		children: /* @__PURE__ */ jsx("div", {
			className: "max-w-2xl",
			children: status === "sent" ? /* @__PURE__ */ jsxs("div", {
				className: "rounded bg-tint p-6 sm:p-10",
				children: [
					/* @__PURE__ */ jsx(UncleMark, { className: "coin-in size-20" }),
					/* @__PURE__ */ jsx("h2", {
						ref: sentHeading,
						tabIndex: -1,
						className: "mt-5 text-3xl font-extrabold outline-none sm:text-4xl",
						children: "Message sent"
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "mt-2 text-lg",
						children: [
							"Thank you. We’ll reply to ",
							/* @__PURE__ */ jsx("strong", {
								className: "[overflow-wrap:anywhere]",
								children: sentTo
							}),
							"."
						]
					}),
					/* @__PURE__ */ jsx("button", {
						onClick: () => setStatus("idle"),
						className: "btn-secondary mt-6",
						children: "Send another message"
					})
				]
			}) : /* @__PURE__ */ jsxs("form", {
				ref: formElement,
				onSubmit: send,
				noValidate: true,
				children: [
					/* @__PURE__ */ jsxs(Question, {
						number: 1,
						title: "Who are you?",
						done: !missing.name,
						children: [
							/* @__PURE__ */ jsx("label", {
								htmlFor: "name",
								className: "mb-1.5 block font-semibold",
								children: "Your name"
							}),
							/* @__PURE__ */ jsx("input", {
								...bind("name"),
								maxLength: 100,
								autoComplete: "name"
							}),
							problem("name")
						]
					}),
					/* @__PURE__ */ jsxs(Question, {
						number: 2,
						title: "What would you like to say?",
						done: !missing.reason && !missing.message,
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "flex flex-wrap gap-2",
								role: "radiogroup",
								"aria-label": "What is it about?",
								"aria-describedby": errors.reason ? "reason-error" : void 0,
								children: REASONS.map(({ value, label }) => /* @__PURE__ */ jsxs("label", {
									className: "flex min-h-11 cursor-pointer items-center rounded border border-ink px-4 font-semibold transition-colors hover:bg-tint has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-link",
									children: [/* @__PURE__ */ jsx("input", {
										type: "radio",
										name: "reason",
										value,
										checked: form.reason === value,
										onChange: () => set("reason", value),
										className: "sr-only"
									}), label]
								}, value))
							}),
							problem("reason"),
							/* @__PURE__ */ jsx("label", {
								htmlFor: "message",
								className: "mb-1.5 mt-5 block font-semibold",
								children: "Your message"
							}),
							/* @__PURE__ */ jsx("textarea", {
								...bind("message"),
								rows: 5,
								maxLength: 5e3
							}),
							problem("message")
						]
					}),
					/* @__PURE__ */ jsx(Question, {
						number: 3,
						title: "How can we reach you?",
						done: !missing.email && !missing.phone,
						children: /* @__PURE__ */ jsxs("div", {
							className: "grid gap-5 sm:grid-cols-2",
							children: [/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("label", {
									htmlFor: "email",
									className: "mb-1.5 block font-semibold",
									children: "Email"
								}),
								/* @__PURE__ */ jsx("input", {
									...bind("email"),
									type: "email",
									inputMode: "email",
									maxLength: 254,
									autoComplete: "email"
								}),
								problem("email")
							] }), /* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("label", {
									htmlFor: "phone",
									className: "mb-1.5 block font-semibold",
									children: "Phone number"
								}),
								/* @__PURE__ */ jsx("input", {
									...bind("phone"),
									type: "tel",
									inputMode: "tel",
									maxLength: 25,
									autoComplete: "tel"
								}),
								problem("phone")
							] })]
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "hidden",
						"aria-hidden": "true",
						children: /* @__PURE__ */ jsx("input", {
							name: "trap",
							tabIndex: -1,
							autoComplete: "off",
							value: form.trap,
							onChange: (event) => set("trap", event.target.value)
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "pl-14 sm:pl-20",
						children: [failure && /* @__PURE__ */ jsx("p", {
							role: "alert",
							className: "mb-5 rounded border border-loss p-4 font-semibold text-loss",
							children: failure
						}), /* @__PURE__ */ jsx("button", {
							type: "submit",
							disabled: status === "sending",
							className: "btn-primary min-h-14 w-full px-10 text-lg sm:w-auto",
							children: status === "sending" ? "Sending…" : "Submit"
						})]
					})
				]
			})
		})
	})] });
}
export { ContactUsPage as default };
