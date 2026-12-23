import { sampleCalculatorConfigs } from "../data/calculatorConfigs/sampleConfigs";
import { posts } from "../data/blogPosts/posts";

export interface SearchResult {
  type: "calculator" | "blog";
  title: string;
  description: string;
  href: string;
  categoryName?: string;
  icon?: string;
}

/**
 * Searches calculators and blog posts. An exact name comes first, then names that start
 * with the words typed, then anything that contains them.
 */
export function searchSite(query: string, limit = 8): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: { result: SearchResult; rank: number }[] = [];

  for (const calc of Object.values(sampleCalculatorConfigs)) {
    const nameLower = calc.name.toLowerCase();
    const haystack = `${nameLower} ${calc.shortDescription.toLowerCase()} ${calc.category?.name.toLowerCase() ?? ""}`;
    if (!haystack.includes(q)) continue;

    const rank = nameLower === q ? 0 : nameLower.startsWith(q) ? 1 : 2;
    results.push({
      rank,
      result: {
        type: "calculator",
        title: calc.name,
        description: calc.shortDescription,
        href: `/calculators/${calc.slug}`,
        categoryName: calc.category?.name,
        icon: calc.icon,
      },
    });
  }

  for (const post of posts) {
    const titleLower = post.title.toLowerCase();
    const haystack = `${titleLower} ${post.excerpt.toLowerCase()} ${post.tags.join(" ").toLowerCase()}`;
    if (!haystack.includes(q)) continue;

    const rank = titleLower === q ? 0 : titleLower.startsWith(q) ? 1 : 3; // blog ranks slightly below a "contains" calculator match
    results.push({
      rank,
      result: {
        type: "blog",
        title: post.title,
        description: post.excerpt,
        href: `/blog/${post.slug}`,
        categoryName: post.category.name,
      },
    });
  }

  return results
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map((r) => r.result);
}
