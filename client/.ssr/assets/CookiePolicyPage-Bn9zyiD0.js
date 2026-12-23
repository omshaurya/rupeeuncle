import { t as LegalPageLayout } from "./LegalPageLayout-L8QufzNV.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/pages/CookiePolicyPage.tsx
function CookiePolicyPage() {
	return /* @__PURE__ */ jsxs(LegalPageLayout, {
		title: "Cookie Policy",
		description: "Which cookies RupeeUncle and its advertising and analytics partners may use, and how you can control or block them.",
		canonicalPath: "/cookie-policy",
		lastUpdated: "24 June 2026",
		children: [
			/* @__PURE__ */ jsx("p", { children: "This page explains what cookies and similar local storage technologies RupeeUncle uses, and how you can control them." }),
			/* @__PURE__ */ jsx("h2", {
				id: "what-are-cookies",
				children: "What Are Cookies?"
			}),
			/* @__PURE__ */ jsx("p", { children: "Cookies are small text files stored on your device by your browser. We also use browser local storage, which works similarly but stays strictly on your device and is never transmitted to our servers." }),
			/* @__PURE__ */ jsx("h2", {
				id: "what-we-use",
				children: "What We Use, Specifically"
			}),
			/* @__PURE__ */ jsxs("ul", { children: [
				/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("strong", { children: "Theme preference (local storage):" }), " remembers whether you've chosen dark or light mode, so you don't have to reselect it on every visit. Never leaves your device."] }),
				/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("strong", { children: "Recently used calculators (local storage):" }), " remembers which calculators you've recently used for quick access. Never leaves your device."] }),
				/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("strong", { children: "Advertising cookies (Google AdSense):" }), " if ads are displayed on this site, Google and its partners may set cookies to serve relevant ads and measure ad performance, based on your browsing across sites."] }),
				/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("strong", { children: "Basic analytics cookies:" }), " may be used to understand aggregate traffic patterns (which pages and calculators are most used) — not to identify you individually."] })
			] }),
			/* @__PURE__ */ jsx("h2", {
				id: "controlling-cookies",
				children: "Controlling Cookies"
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"You can clear cookies and local storage at any time through your browser's settings. Doing so will reset your theme preference and recently-used calculator list, but won't affect your ability to use any calculator. To opt out of personalized advertising specifically, visit",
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
				id: "changes",
				children: "Changes to This Policy"
			}),
			/* @__PURE__ */ jsx("p", { children: "We may update this policy as our use of cookies changes. Check back periodically for updates." }),
			/* @__PURE__ */ jsx("h2", {
				id: "contact",
				children: "Contact"
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"Questions about our cookie use? Reach out via our",
				" ",
				/* @__PURE__ */ jsx("a", {
					href: "/contact-us",
					children: "Contact Us"
				}),
				" page."
			] })
		]
	});
}
export { CookiePolicyPage as default };
