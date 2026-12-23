import { t as LegalPageLayout } from "./LegalPageLayout-L8QufzNV.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/pages/PrivacyPolicyPage.tsx
function PrivacyPolicyPage() {
	return /* @__PURE__ */ jsxs(LegalPageLayout, {
		title: "Privacy Policy",
		description: "What RupeeUncle collects, what stays in your browser, how contact messages reach us, and how to have your details deleted.",
		canonicalPath: "/privacy-policy",
		lastUpdated: "23 December 2026",
		children: [
			/* @__PURE__ */ jsx("p", { children: "RupeeUncle (\"we\", \"us\", \"our\") provides free financial calculators, articles, and tools at this website. This policy explains what information we collect, why, and how it's handled. We do not require an account or login to use any calculator on this site." }),
			/* @__PURE__ */ jsx("h2", {
				id: "information-we-collect",
				children: "Information We Collect"
			}),
			/* @__PURE__ */ jsx("p", { children: "We collect information in three ways:" }),
			/* @__PURE__ */ jsxs("ul", { children: [
				/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("strong", { children: "Calculator inputs:" }), " the numbers you enter into a calculator (e.g. loan amount, salary) are processed entirely in your browser to compute results. We do not transmit or store individual calculator inputs on our servers."] }),
				/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("strong", { children: "Recently used calculators:" }), " for your convenience, the calculators you've recently used are saved in your browser's local storage so you can return to them quickly. Use Clear history on the homepage to remove saved calculations. If you copy and share a result link, anyone with that link can read the inputs."] }),
				/* @__PURE__ */ jsxs("li", { children: [
					/* @__PURE__ */ jsx("strong", { children: "Contact form submissions:" }),
					" if you use our Contact Us page, we receive your name, email, phone number and message by email so we can respond to you. The form is delivered by",
					" ",
					/* @__PURE__ */ jsx("a", {
						href: "https://formsubmit.co",
						target: "_blank",
						rel: "noopener noreferrer",
						children: "FormSubmit"
					}),
					", an outside service that handles your message on its way to us and may keep a copy for a limited time. We do not keep a copy in a database of our own."
				] })
			] }),
			/* @__PURE__ */ jsx("h2", {
				id: "cookies-and-analytics",
				children: "Cookies and Analytics"
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"We may use cookies and similar technologies for basic site analytics (to understand which calculators and articles are most useful) and to serve advertisements through Google AdSense. See our ",
				/* @__PURE__ */ jsx("a", {
					href: "/cookie-policy",
					children: "Cookie Policy"
				}),
				" for details on what's used and how to control it."
			] }),
			/* @__PURE__ */ jsx("h2", {
				id: "advertising",
				children: "Advertising"
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"This site may display ads served by Google AdSense and other ad networks. These third parties may use cookies to serve ads based on your prior visits to this or other websites. You can opt out of personalized advertising through",
				" ",
				/* @__PURE__ */ jsx("a", {
					href: "https://adssettings.google.com",
					target: "_blank",
					rel: "noopener noreferrer",
					children: "Google's Ad Settings"
				}),
				"."
			] }),
			/* @__PURE__ */ jsx("h2", {
				id: "third-party-links",
				children: "Third-Party and Affiliate Links"
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"Some pages may contain affiliate links to financial products (credit cards, demat accounts, insurance, etc.). If you click through and make a purchase or sign up, we may earn a commission at no extra cost to you. We only recommend products we believe are genuinely useful, but we encourage you to do your own research before any financial decision. See our",
				" ",
				/* @__PURE__ */ jsx("a", {
					href: "/affiliate-disclosure",
					children: "Affiliate Disclosure"
				}),
				" for more detail."
			] }),
			/* @__PURE__ */ jsx("h2", {
				id: "data-security",
				children: "Data Security"
			}),
			/* @__PURE__ */ jsx("p", { children: "Contact form messages leave your browser over an encrypted connection to FormSubmit, which forwards them to our email inbox. We do not sell or share your personal information with third parties for their own marketing purposes." }),
			/* @__PURE__ */ jsx("h2", {
				id: "your-rights",
				children: "Your Rights"
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"You can request that we delete any contact form submission you've made by emailing us through the ",
				/* @__PURE__ */ jsx("a", {
					href: "/contact-us",
					children: "Contact Us"
				}),
				" page with your request."
			] }),
			/* @__PURE__ */ jsx("h2", {
				id: "changes",
				children: "Changes to This Policy"
			}),
			/* @__PURE__ */ jsx("p", { children: "We may update this policy from time to time. The \"Last updated\" date at the top of this page reflects the most recent revision." }),
			/* @__PURE__ */ jsx("h2", {
				id: "contact",
				children: "Contact"
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"Questions about this policy? Reach out via our ",
				/* @__PURE__ */ jsx("a", {
					href: "/contact-us",
					children: "Contact Us"
				}),
				" ",
				"page."
			] })
		]
	});
}
export { PrivacyPolicyPage as default };
