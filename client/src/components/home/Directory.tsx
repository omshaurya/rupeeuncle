import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { CALCULATOR_COUNT, CATEGORIES } from "../../data/categories";

const shorten = (name: string) => name.replace(/ Calculator(?= \(|$)/, "").replace(" (Snowball vs Avalanche)", "");

/** Every calculator on one screen, filtered as you type. */
export default function Directory() {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const groups = useMemo(() => CATEGORIES.map(category => ({
    ...category,
    matches: category.calculators.filter(calc => {
      const text = `${calc.name} ${calc.shortDescription} ${category.name}`.toLowerCase();
      return words.every(word => text.includes(word));
    }),
  })), [query]);
  const found = groups.reduce((sum, group) => sum + group.matches.length, 0);

  return (
    <section className="wrap pt-16 sm:pt-24" aria-labelledby="directory-title">
      <div className="grid items-end gap-6 md:grid-cols-2">
        <h2 id="directory-title" className="text-3xl font-extrabold sm:text-5xl">What do you need to work out?</h2>
        <div>
          <label htmlFor="directory-search" className="mb-2 block font-semibold">Filter all {CALCULATOR_COUNT} calculators</label>
          <div className="relative">
            <Search size={22} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              id="directory-search"
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Try “home loan” or “tax”"
              className="h-14 w-full rounded border border-ink bg-sheet pl-12 pr-4 text-lg placeholder:text-muted"
            />
          </div>
        </div>
      </div>
      <p role="status" className="sr-only">{query && `${found} calculators found`}</p>

      <div className="mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-6">
        {groups.map(({ slug, name, matches }, i) => matches.length > 0 && (
          <section
            key={slug}
            data-cat={slug}
            data-reveal={query ? undefined : ""}
            className={`rounded bg-cat p-5 text-on-cat sm:p-7 ${
              query ? "xl:col-span-3" : ["md:col-span-2 xl:col-span-6", "xl:col-span-3", "xl:col-span-3", "xl:col-span-3", "xl:col-span-3", "xl:col-span-3", "xl:col-span-3"][i]
            }`}
          >
            <h3 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
              <Link to={`/calculators/category/${slug}`} className="decoration-2 underline-offset-4 hover:underline">{name}</Link>
            </h3>
            <ul className={`mt-4 columns-2 gap-x-5 sm:gap-x-8 ${!query && i === 0 ? "xl:columns-4" : ""}`}>
              {matches.map(calc => (
                <li key={calc.slug} className="break-inside-avoid">
                  <Link to={`/calculators/${calc.slug}`} className="block py-2 font-semibold leading-tight decoration-2 underline-offset-4 hover:underline">
                    {shorten(calc.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {found === 0 && (
        <p className="mt-2 text-lg">
          Nothing matches “{query}”. <button onClick={() => setQuery("")} className="link">Show all calculators</button>
        </p>
      )}
    </section>
  );
}
