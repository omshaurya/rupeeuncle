import { t as LegalPageLayout } from "./LegalPageLayout-L8QufzNV.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/pages/DmcaPolicyPage.tsx
function DmcaPolicyPage() {
	return /* @__PURE__ */ jsxs(LegalPageLayout, {
		title: "DMCA Policy",
		description: "How to report content on RupeeUncle that you believe infringes your copyright, and what to include in the notice.",
		canonicalPath: "/dmca-policy",
		lastUpdated: "24 June 2026",
		children: [
			/* @__PURE__ */ jsx("p", { children: "RupeeUncle respects the intellectual property rights of others and expects users and contributors to do the same. We respond to clear notices of alleged copyright infringement." }),
			/* @__PURE__ */ jsx("h2", {
				id: "filing-a-notice",
				children: "Filing a Takedown Notice"
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"If you believe content on this site infringes your copyright, please send a notice via our ",
				/* @__PURE__ */ jsx("a", {
					href: "/contact-us",
					children: "Contact Us"
				}),
				" page including:"
			] }),
			/* @__PURE__ */ jsxs("ul", { children: [
				/* @__PURE__ */ jsx("li", { children: "A description of the copyrighted work you claim has been infringed" }),
				/* @__PURE__ */ jsx("li", { children: "The exact URL(s) on RupeeUncle where the allegedly infringing content appears" }),
				/* @__PURE__ */ jsx("li", { children: "Your contact information (name, email, address)" }),
				/* @__PURE__ */ jsx("li", { children: "A statement that you have a good-faith belief the use is not authorized by the copyright owner, its agent, or the law" }),
				/* @__PURE__ */ jsx("li", { children: "A statement, under penalty of perjury, that the information in your notice is accurate and that you are the copyright owner or authorized to act on their behalf" })
			] }),
			/* @__PURE__ */ jsx("h2", {
				id: "our-response",
				children: "Our Response"
			}),
			/* @__PURE__ */ jsx("p", { children: "Upon receiving a valid notice, we will review the claim and remove or disable access to the allegedly infringing content as appropriate, and will make reasonable efforts to notify the party who posted or is responsible for the content." }),
			/* @__PURE__ */ jsx("h2", {
				id: "counter-notice",
				children: "Counter-Notification"
			}),
			/* @__PURE__ */ jsx("p", { children: "If you believe content was removed in error, you may submit a counter-notice through the same Contact Us channel, including your contact information and a statement under penalty of perjury that you have a good-faith belief the content was removed as a result of mistake or misidentification." }),
			/* @__PURE__ */ jsx("h2", {
				id: "contact",
				children: "Contact"
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"Submit DMCA notices via our ",
				/* @__PURE__ */ jsx("a", {
					href: "/contact-us",
					children: "Contact Us"
				}),
				" page."
			] })
		]
	});
}
export { DmcaPolicyPage as default };
