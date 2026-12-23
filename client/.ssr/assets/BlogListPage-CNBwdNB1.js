import { Link, useParams, useSearchParams } from "react-router-dom";
import { a as posts, f as TopicArt, l as useSeo, p as TOPICS, u as PostRow } from "../prerender.js";
import { t as PageBand } from "./PageBand-wThz5MjH.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/pages/BlogListPage.tsx
var OLD_NAMES = {
	"mutual-funds": "funds",
	taxation: "tax",
	"personal-finance": "money-basics"
};
function BlogListPage() {
	const { topic } = useParams();
	const [params] = useSearchParams();
	const old = params.get("category");
	const active = topic ?? (old && (OLD_NAMES[old] ?? old));
	const current = TOPICS.find((item) => item.slug === active);
	const title = current ? current.name : "Money, explained in depth";
	const intro = current ? `${current.blurb} In-depth, with worked numbers in rupees and a story in each one.` : `${posts.length} guides, from how a bank works to shares, insurance and tax. Each has a comparison from daily life and worked numbers. Book summaries too.`;
	useSeo({
		title: current ? `${current.name} Explained` : "Finance Explained: Guides, Tips and Book Summaries",
		description: current ? `${current.blurb} ${posts.filter((post) => post.category.slug === current.slug).length} in-depth guides for India, with worked numbers in rupees.` : intro,
		canonicalPath: current ? "/blog/topic/" + current.slug : "/blog",
		noindex: !!active && !current
	});
	const tab = "flex min-h-11 items-center whitespace-nowrap rounded px-4 font-semibold transition-colors";
	const on = "bg-ink text-paper";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageBand, {
		title,
		intro,
		category: current?.colour ?? "personal-finance",
		trail: [{
			label: "Home",
			to: "/"
		}, ...current ? [{
			label: "Blog",
			to: "/blog"
		}] : []],
		art: current && /* @__PURE__ */ jsx(TopicArt, { topic: current.slug })
	}), /* @__PURE__ */ jsxs("div", {
		className: "wrap",
		children: [
			/* @__PURE__ */ jsxs("nav", {
				"aria-label": "Topics",
				className: "-mx-5 flex gap-1 overflow-x-auto px-5 py-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0",
				children: [/* @__PURE__ */ jsx(Link, {
					to: "/blog",
					"aria-current": !active ? "page" : void 0,
					className: `${tab} ${!active ? on : "hover:bg-tint"}`,
					children: "All"
				}), TOPICS.map(({ slug, name }) => /* @__PURE__ */ jsx(Link, {
					to: "/blog/topic/" + slug,
					"aria-current": current?.slug === slug ? "page" : void 0,
					className: `${tab} ${current?.slug === slug ? on : "hover:bg-tint"}`,
					children: name
				}, slug))]
			}),
			active && !current && /* @__PURE__ */ jsxs("p", {
				className: "py-16 text-lg",
				children: [
					"There’s no topic called “",
					active,
					"”. ",
					/* @__PURE__ */ jsx(Link, {
						to: "/blog",
						className: "link",
						children: "See all topics"
					})
				]
			}),
			(active ? TOPICS.filter((item) => item === current) : TOPICS).map(({ slug, name, blurb, colour }) => /* @__PURE__ */ jsxs("section", {
				className: current ? "" : "grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 pt-14 lg:grid-cols-[17rem_minmax(0,1fr)]",
				children: [!current && /* @__PURE__ */ jsxs("div", {
					"data-cat": colour,
					"data-reveal": true,
					className: "flex items-center justify-between gap-4 self-start rounded bg-cat p-5 text-on-cat lg:sticky lg:top-20 lg:block",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "text-2xl font-extrabold",
							children: name
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 leading-snug",
							children: blurb
						})]
					}), /* @__PURE__ */ jsx(TopicArt, {
						topic: slug,
						className: "w-24 shrink-0 sm:w-36 lg:mt-4 lg:w-full"
					})]
				}), /* @__PURE__ */ jsx("ul", {
					className: "border-t border-ink",
					children: posts.filter((post) => post.category.slug === slug).map((post) => /* @__PURE__ */ jsx(PostRow, {
						post,
						grouped: true,
						heading: current ? "h2" : "h3"
					}, post.slug))
				})]
			}, slug))
		]
	})] });
}
export { BlogListPage as default };
