// Writes src/data/blogPosts/noteIndex.ts from the guides in notes/. Lists and search use the
// index, so visitors download a guide's full text only when they open it.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { TOPICS } from "../src/data/blogPosts/topics.ts";

const folder = new URL("../src/data/blogPosts/notes/", import.meta.url);
const target = new URL("../src/data/blogPosts/noteIndex.ts", import.meta.url);

const words = value => typeof value === "string" ? value.split(/\s+/).length
  : Object.values(value ?? {}).reduce((sum, part) => sum + words(part), 0);

const listed = TOPICS.flatMap(topic => topic.notes);
const files = (await readdir(folder)).filter(name => name.endsWith(".ts")).map(name => name.slice(0, -3));
for (const slug of files) if (!listed.includes(slug)) throw new Error(`Add ${slug} to a topic in topics.ts`);
if (new Set(listed).size !== listed.length) throw new Error("A guide is listed twice in topics.ts");

const index = {};
for (const slug of listed) {
  const { default: note } = await import(new URL(slug + ".ts", folder));
  const { title, author, definition, types, calculators, ...rest } = note;
  index[slug] = {
    title,
    definition,
    keywords: [...(author ? [author] : []), ...types.map(type => type.name)],
    calculators,
    minutes: Math.max(1, Math.round(words({ definition, types, ...rest }) / 200)),
  };
}

const text = `// Written by scripts/index-notes.mjs. Change the files in notes/ instead.
export interface NoteSummary {
  title: string;
  definition: string;
  keywords: string[];
  calculators: string[];
  minutes: number;
}

export const noteIndex: Record<string, NoteSummary> = ${JSON.stringify(index, null, 2)};
`;
if (await readFile(target, "utf8").catch(() => "") !== text) await writeFile(target, text);
