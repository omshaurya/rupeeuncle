import { a as posts, k as sampleCalculatorConfigs } from "../prerender.js";
// src/utils/search.ts
/**
* Searches calculators and blog posts. An exact name comes first, then names that start
* with the words typed, then anything that contains them.
*/
function searchSite(query, limit = 8) {
	const q = query.trim().toLowerCase();
	if (!q) return [];
	const results = [];
	for (const calc of Object.values(sampleCalculatorConfigs)) {
		const nameLower = calc.name.toLowerCase();
		if (!`${nameLower} ${calc.shortDescription.toLowerCase()} ${calc.category?.name.toLowerCase() ?? ""}`.includes(q)) continue;
		const rank = nameLower === q ? 0 : nameLower.startsWith(q) ? 1 : 2;
		results.push({
			rank,
			result: {
				type: "calculator",
				title: calc.name,
				description: calc.shortDescription,
				href: `/calculators/${calc.slug}`,
				categoryName: calc.category?.name,
				icon: calc.icon
			}
		});
	}
	for (const post of posts) {
		const titleLower = post.title.toLowerCase();
		if (!`${titleLower} ${post.excerpt.toLowerCase()} ${post.tags.join(" ").toLowerCase()}`.includes(q)) continue;
		const rank = titleLower === q ? 0 : titleLower.startsWith(q) ? 1 : 3;
		results.push({
			rank,
			result: {
				type: "blog",
				title: post.title,
				description: post.excerpt,
				href: `/blog/${post.slug}`,
				categoryName: post.category.name
			}
		});
	}
	return results.sort((a, b) => a.rank - b.rank).slice(0, limit).map((r) => r.result);
}
export { searchSite };
