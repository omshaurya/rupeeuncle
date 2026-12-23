import { sampleCalculatorConfigs } from "../calculatorConfigs/sampleConfigs";
import type { BlogListItem, BlogPost, Note } from "../../types/blog";
import { noteIndex, type NoteSummary } from "./noteIndex";
import { guides } from "./samplePosts";
import { TOPICS, type Topic } from "./topics";

function toPost(slug: string, note: NoteSummary, topic: Topic): BlogPost {
  return {
    isNote: true,
    slug,
    title: note.title,
    excerpt: note.definition,
    category: { slug: topic.slug, name: topic.name },
    tags: [topic.name, ...note.keywords],
    author: { name: "RupeeUncle" },
    publishedAt: "2026-12-23T00:00:00+05:30",
    readingTimeMinutes: note.minutes,
    featuredImage: { url: "/social.png" },
    content: "",
    tableOfContents: [],
    faqs: [],
    relatedPosts: [],
    relatedCalculators: note.calculators.map(calculator => {
      const config = sampleCalculatorConfigs[calculator];
      if (!config) throw new Error(`${slug} points to a missing calculator: ${calculator}`);
      return { slug: calculator, name: config.name, shortDescription: config.shortDescription };
    }),
  };
}

export const posts: BlogPost[] = [
  ...TOPICS.flatMap(topic => topic.notes.map(slug => toPost(slug, noteIndex[slug], topic))),
  ...guides,
];

export const findPost = (slug: string) => posts.find(post => post.slug === slug);

const files = import.meta.glob<Note>("./notes/*.ts", { import: "default" });
const loading = new Map<string, Promise<Note>>();

/** Loads the full text of a guide. Returns the same promise each time, as React's use() needs. */
export function loadNote(slug: string): Promise<Note> {
  let note = loading.get(slug);
  if (!note) {
    note = files[`./notes/${slug}.ts`]();
    loading.set(slug, note);
    // After a dropped connection, the next visit should try again.
    note.catch(() => loading.delete(slug));
  }
  return note;
}

/** Up to three others: the rest of the same topic first, then the topics that follow it. */
export function relatedTo(post: BlogPost): BlogListItem[] {
  const at = posts.indexOf(post);
  const others = [...posts.slice(at + 1), ...posts.slice(0, at)];
  const same = others.filter(other => other.category.slug === post.category.slug);
  return [...same, ...others.filter(other => !same.includes(other))].slice(0, 3);
}
