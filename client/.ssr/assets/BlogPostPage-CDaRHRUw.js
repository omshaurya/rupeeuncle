import { use } from "react";
import { Link, useParams } from "react-router-dom";
import { SITE, c as JsonLd, d as Photo, f as TopicArt, i as loadNote, j as UncleMark, l as useSeo, m as topicOf, o as relatedTo, previewPath, r as findPost, s as BreadcrumbData } from "../prerender.js";
import { Plus } from "lucide-react";
import { t as PageBand } from "./PageBand-wThz5MjH.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { n as RelatedCalculators, r as FaqAccordion, t as RelatedPosts } from "./RelatedPosts-qwrmYzdA.js";
// src/components/blog/TableOfContents.tsx
function TableOfContents({ items }) {
	if (items.length === 0) return null;
	return /* @__PURE__ */ jsxs("nav", {
		"aria-label": "On this page",
		className: "sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto border-t border-ink pt-4",
		children: [/* @__PURE__ */ jsx("p", {
			className: "mb-2 font-bold",
			children: "On this page"
		}), /* @__PURE__ */ jsx("ul", { children: items.map((item) => /* @__PURE__ */ jsx("li", {
			style: { paddingLeft: `${(item.level - 2) * 12}px` },
			children: /* @__PURE__ */ jsx("a", {
				href: "#" + item.id,
				className: "block py-1.5 leading-snug text-muted underline-offset-4 hover:text-ink hover:underline",
				children: item.text
			})
		}, item.id)) })]
	});
}
// src/components/blog/ArticleBody.tsx
/** Renders a guide. Its HTML is written in this repository, never by visitors. */
function ArticleBody({ html }) {
	return /* @__PURE__ */ jsx("div", {
		className: "prose-article max-w-none text-ink",
		dangerouslySetInnerHTML: { __html: html }
	});
}
// src/components/blog/NoteBody.tsx
var heading = "scroll-mt-24 text-2xl font-extrabold sm:text-3xl";
var sectionId = (index) => "part-" + (index + 1);
function noteContents(note) {
	return [
		["analogy", "Think of it like this"],
		["how-it-works", "How it works"],
		["types", note.typesTitle ?? "Types"],
		["example", "Example"],
		...note.sections.map(({ title }, index) => [sectionId(index), title]),
		["story", note.story.title],
		["watch-out", "Watch out for"],
		["questions", "Common questions"]
	].map(([id, text]) => ({
		id,
		text,
		level: 2
	}));
}
function Block({ block, label }) {
	if (typeof block === "string") return /* @__PURE__ */ jsx("p", {
		className: "mt-4",
		children: block
	});
	if ("list" in block) return /* @__PURE__ */ jsx("ul", {
		className: "mt-4 list-disc space-y-2 pl-5 marker:text-link",
		children: block.list.map((item) => /* @__PURE__ */ jsx("li", { children: item }, item))
	});
	if ("steps" in block) return /* @__PURE__ */ jsx("ol", {
		className: "mt-4 list-decimal space-y-2 pl-7 marker:font-bold marker:text-link",
		children: block.steps.map((item) => /* @__PURE__ */ jsx("li", { children: item }, item))
	});
	const [head, ...rows] = block.table;
	return /* @__PURE__ */ jsx("div", {
		role: "region",
		"aria-label": label + ", table",
		tabIndex: 0,
		className: "mt-6 overflow-x-auto [overflow-wrap:normal]",
		children: /* @__PURE__ */ jsxs("table", {
			className: "w-full text-left text-base leading-snug tabular-nums",
			children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", {
				className: "border-b border-ink",
				children: head.map((cell, column) => cell ? /* @__PURE__ */ jsx("th", {
					scope: "col",
					className: "py-2.5 pr-5 align-bottom font-bold last:pr-0",
					children: cell
				}, column) : /* @__PURE__ */ jsx("td", {}, column))
			}) }), /* @__PURE__ */ jsx("tbody", { children: rows.map((row, index) => /* @__PURE__ */ jsx("tr", {
				className: "border-b border-rule",
				children: row.map((cell, column) => column === 0 ? /* @__PURE__ */ jsx("th", {
					scope: "row",
					className: "min-w-28 py-3 pr-5 align-top font-semibold",
					children: cell
				}, column) : /* @__PURE__ */ jsx("td", {
					className: "min-w-24 py-3 pr-5 align-top text-muted last:pr-0",
					children: cell
				}, column))
			}, index)) })]
		})
	});
}
/** A guide. The order never changes: what it is, a comparison, how it works, types, numbers, depth, a story, cautions. */
function NoteBody({ note }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "max-w-3xl space-y-12 text-lg leading-relaxed sm:space-y-16",
		children: [
			/* @__PURE__ */ jsxs("section", { children: [
				/* @__PURE__ */ jsx("h2", {
					id: "definition",
					className: "sr-only",
					children: note.author ? "In short" : "Definition"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-2xl font-semibold leading-snug tracking-[-0.015em] sm:text-3xl",
					children: note.definition
				}),
				note.author && /* @__PURE__ */ jsxs("p", {
					className: "mt-4 text-muted",
					children: [
						"Book by ",
						note.author,
						". This is our own summary, and no replacement for the book."
					]
				})
			] }),
			/* @__PURE__ */ jsxs("section", {
				"data-reveal": true,
				className: "rounded bg-cat p-6 text-on-cat sm:p-8",
				children: [/* @__PURE__ */ jsx("h2", {
					id: "analogy",
					className: heading,
					children: "Think of it like this"
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-3 text-xl leading-relaxed",
					children: note.analogy
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				"data-reveal": true,
				children: [/* @__PURE__ */ jsx("h2", {
					id: "how-it-works",
					className: heading,
					children: "How it works"
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-3",
					children: note.how
				})]
			}),
			/* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", {
				id: "types",
				className: heading,
				"data-reveal": true,
				children: note.typesTitle ?? "Types"
			}), /* @__PURE__ */ jsx("dl", {
				className: "mt-4 border-t border-ink",
				children: note.types.map(({ name, text }) => /* @__PURE__ */ jsxs("div", {
					"data-reveal": true,
					className: "grid gap-x-8 gap-y-1 border-b border-rule py-4 sm:grid-cols-[13rem_1fr]",
					children: [/* @__PURE__ */ jsx("dt", {
						className: "font-bold leading-snug",
						children: name
					}), /* @__PURE__ */ jsx("dd", {
						className: "leading-snug text-muted",
						children: text
					})]
				}, name))
			})] }),
			/* @__PURE__ */ jsxs("section", {
				"data-reveal": true,
				className: "rounded bg-tint p-6 sm:p-8",
				children: [/* @__PURE__ */ jsx("h2", {
					id: "example",
					className: heading,
					children: "Example"
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-3 tabular-nums",
					children: note.example
				})]
			}),
			note.sections.map(({ title, body }, index) => /* @__PURE__ */ jsxs("section", {
				"data-reveal": true,
				children: [/* @__PURE__ */ jsx("h2", {
					id: sectionId(index),
					className: heading,
					children: title
				}), body.map((block, at) => /* @__PURE__ */ jsx(Block, {
					block,
					label: title
				}, at))]
			}, title)),
			/* @__PURE__ */ jsxs("section", {
				"data-reveal": true,
				className: "border-y-2 border-ink py-8 sm:py-10",
				children: [
					/* @__PURE__ */ jsx("h2", {
						id: "story",
						className: heading,
						children: note.story.title
					}),
					note.story.body.map((text) => /* @__PURE__ */ jsx("p", {
						className: "mt-4",
						children: text
					}, text)),
					note.story.source && /* @__PURE__ */ jsxs("p", {
						className: "mt-4 text-base text-muted",
						children: ["Source: ", /* @__PURE__ */ jsx("a", {
							href: note.story.source.url,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "link",
							children: note.story.source.name
						})]
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				"data-reveal": true,
				children: [/* @__PURE__ */ jsx("h2", {
					id: "watch-out",
					className: heading,
					children: "Watch out for"
				}), /* @__PURE__ */ jsx("ul", {
					className: "mt-3 list-disc space-y-2 pl-5 marker:text-link",
					children: note.watch.map((item) => /* @__PURE__ */ jsx("li", { children: item }, item))
				})]
			})
		]
	});
}
// src/components/blog/AuthorBox.tsx
function AuthorBox({ author }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex max-w-[68ch] items-start gap-4 rounded bg-tint p-5",
		children: [author.avatar ? /* @__PURE__ */ jsx("img", {
			src: author.avatar,
			alt: "",
			className: "size-12 shrink-0 rounded-full object-cover"
		}) : /* @__PURE__ */ jsx(UncleMark, { className: "size-12 shrink-0" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
			className: "font-bold",
			children: author.name
		}), author.bio && /* @__PURE__ */ jsx("p", {
			className: "mt-1 leading-snug text-muted",
			children: author.bio
		})] })]
	});
}
// src/pages/BlogPostPage.tsx
function BlogPostPage() {
	const { slug = "" } = useParams();
	const post = findPost(slug);
	useSeo({
		title: !post ? "Article not found" : /^What (is|are) .{1,18}\?$/.test(post.title) ? post.title + " Meaning, types and examples" : post.title,
		description: post?.excerpt ?? "Read in-depth guides on money for India.",
		canonicalPath: "/blog/" + slug,
		noindex: !post,
		published: post?.publishedAt
	});
	if (!post) return /* @__PURE__ */ jsxs("div", {
		className: "wrap py-20",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-extrabold",
				children: "Article not found"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-3 text-lg text-muted",
				children: "There isn’t an article at this address. It may have moved."
			}),
			/* @__PURE__ */ jsx(Link, {
				to: "/blog",
				className: "btn-primary mt-6",
				children: "Browse the blog"
			})
		]
	});
	const articleSchema = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: post.title,
		description: post.excerpt,
		image: SITE + previewPath("/blog/" + slug),
		datePublished: post.publishedAt,
		dateModified: post.publishedAt,
		mainEntityOfPage: SITE + "/blog/" + slug,
		articleSection: post.category.name,
		inLanguage: "en-IN",
		author: {
			"@type": "Organization",
			name: post.author.name
		},
		publisher: {
			"@type": "Organization",
			name: "RupeeUncle",
			url: SITE + "/",
			logo: {
				"@type": "ImageObject",
				url: SITE + "/icon-512.png"
			}
		}
	};
	const published = new Date(post.publishedAt).toLocaleDateString("en-IN", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "Asia/Kolkata"
	});
	const topic = topicOf(post.category.slug);
	const note = post.isNote ? use(loadNote(slug)) : null;
	const contents = note ? noteContents(note) : post.tableOfContents;
	const faqs = note ? note.faqs : post.faqs;
	return /* @__PURE__ */ jsxs("div", {
		"data-cat": topic.colour,
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "read-progress",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsx(PageBand, {
				title: post.title,
				intro: `${post.author.name}, ${published}. ${post.readingTimeMinutes ? post.readingTimeMinutes + " min read." : ""}`,
				category: topic.colour,
				art: /* @__PURE__ */ jsx(TopicArt, { topic: topic.slug }),
				trail: [
					{
						label: "Home",
						to: "/"
					},
					{
						label: "Blog",
						to: "/blog"
					},
					{
						label: post.category.name,
						to: "/blog/topic/" + topic.slug
					}
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "wrap grid gap-x-16 pt-10 lg:grid-cols-[minmax(0,1fr)_17rem]",
				children: [/* @__PURE__ */ jsxs("article", {
					className: "min-w-0 [overflow-wrap:anywhere]",
					children: [
						post.featuredImage?.url && post.featuredImage.url !== "/social.png" && /* @__PURE__ */ jsx(Photo, {
							src: post.featuredImage.url,
							alt: post.featuredImage.alt || post.title,
							className: "mb-10 aspect-[16/9] w-full max-w-3xl rounded object-cover"
						}),
						/* @__PURE__ */ jsxs("details", {
							className: "group mb-10 max-w-3xl border-y border-ink lg:hidden",
							children: [/* @__PURE__ */ jsxs("summary", {
								className: "flex min-h-12 list-none items-center justify-between gap-4 py-2 text-lg font-bold [&::-webkit-details-marker]:hidden",
								children: ["On this page", /* @__PURE__ */ jsx(Plus, {
									size: 20,
									className: "shrink-0 transition-transform duration-200 group-open:rotate-45"
								})]
							}), /* @__PURE__ */ jsx("ul", {
								className: "pb-4",
								children: contents.map(({ id, text }) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
									href: "#" + id,
									className: "link block py-2.5 leading-snug",
									children: text
								}) }, id))
							})]
						}),
						note ? /* @__PURE__ */ jsx(NoteBody, { note }) : /* @__PURE__ */ jsx(ArticleBody, { html: post.content }),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-16 space-y-16",
							children: [
								faqs.length > 0 && /* @__PURE__ */ jsx("div", {
									id: "questions",
									className: "max-w-3xl scroll-mt-24",
									children: /* @__PURE__ */ jsx(FaqAccordion, { faqs })
								}),
								/* @__PURE__ */ jsx(RelatedCalculators, { calculators: post.relatedCalculators }),
								post.author.bio && /* @__PURE__ */ jsx(AuthorBox, { author: post.author }),
								/* @__PURE__ */ jsx(RelatedPosts, { posts: relatedTo(post) })
							]
						})
					]
				}), /* @__PURE__ */ jsx("aside", {
					className: "hidden lg:block",
					children: /* @__PURE__ */ jsx(TableOfContents, { items: contents })
				})]
			}),
			/* @__PURE__ */ jsx(JsonLd, { data: articleSchema }),
			/* @__PURE__ */ jsx(BreadcrumbData, { items: [
				["Blog", "/blog"],
				[topic.name, "/blog/topic/" + topic.slug],
				[post.title, "/blog/" + slug]
			] })
		]
	});
}
export { BlogPostPage as default };
