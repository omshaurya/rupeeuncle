import type { TocItem } from "../../types/blog";

interface Props {
  items: TocItem[];
}

export default function TableOfContents({ items }: Props) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="On this page" className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto border-t border-ink pt-4">
      <p className="mb-2 font-bold">On this page</p>
      <ul>
        {items.map((item) => (
          <li key={item.id} style={{ paddingLeft: `${(item.level - 2) * 12}px` }}>
            <a href={"#" + item.id} className="block py-1.5 leading-snug text-muted underline-offset-4 hover:text-ink hover:underline">
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
