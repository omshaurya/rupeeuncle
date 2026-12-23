export interface TocItem {
  id: string;
  text: string;
  level: number;
}

/** A paragraph, a bulleted list, numbered steps, or a table whose first row is the header. */
export type NoteBlock = string | { list: string[] } | { steps: string[] } | { table: string[][] };

/** An in-depth guide. Every guide has the same parts, so readers know where to look. */
export interface Note {
  title: string;
  /** For book summaries: who wrote the book, and when. */
  author?: string;
  /** The definition, in one or two plain sentences. */
  definition: string;
  analogy: string;
  how: string;
  /** Heading for the types, when "Types" doesn't fit. */
  typesTitle?: string;
  types: { name: string; text: string }[];
  example: string;
  sections: { title: string; body: NoteBlock[] }[];
  /** Something that happened, or an illustration that is labelled as one. */
  story: { title: string; body: string[]; source?: { name: string; url: string } };
  watch: string[];
  faqs: { question: string; answer: string }[];
  /** Slugs of calculators that go with the guide. */
  calculators: string[];
}

export interface BlogAuthor {
  name: string;
  bio?: string;
  avatar?: string;
}

export interface BlogCategory {
  name: string;
  slug: string;
}

export interface BlogListItem {
  title: string;
  slug: string;
  excerpt: string;
  featuredImage: { url: string; alt?: string };
  category: BlogCategory;
  tags: string[];
  author: BlogAuthor;
  readingTimeMinutes: number;
  publishedAt: string;
}

export interface BlogPost extends BlogListItem {
  content: string;
  /** The text is in notes/<slug>.ts and loads when the page opens. */
  isNote?: boolean;
  tableOfContents: TocItem[];
  faqs: { question: string; answer: string }[];
  relatedPosts: BlogListItem[];
  relatedCalculators: {
      name: string;
    slug: string;
    shortDescription: string;
    icon?: string;
  }[];
}
