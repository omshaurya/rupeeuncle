import { track } from "../../utils/analytics";
import { useState, useRef, useEffect, useId } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import type { searchSite } from "../../utils/search";

interface Props {
  /** Focus this field when "/" is pressed. */
  shortcut?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
  onSelect?: () => void;
}

export default function IntelligentSearchBar({
  shortcut = false,
  placeholder = "Search calculators and blog",
  autoFocus = false,
  onSelect,
}: Props) {
  const [query, setQuery] = useState("");
  // The search index includes every blog post, so it is fetched when someone starts to search.
  const [search, setSearch] = useState<{ run: typeof searchSite } | null>(null);
  const loadSearch = () => {
    if (!search) import("../../utils/search").then(module => setSearch({ run: module.searchSite })).catch(() => {});
  };
  const results = search?.run(query) ?? [];
  const listId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!shortcut) return;
    function focusSearch(event: KeyboardEvent) {
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey &&
        !(event.target instanceof HTMLElement && event.target.closest("input,textarea,select,[contenteditable]"))) {
        event.preventDefault();
        containerRef.current?.querySelector("input")?.focus();
      }
    }
    document.addEventListener("keydown", focusSearch);
    return () => document.removeEventListener("keydown", focusSearch);
  }, [shortcut]);

  useEffect(() => {
    if (activeIndex >= 0) document.getElementById(listId + activeIndex)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, listId]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function goTo(href: string) {
    setIsOpen(false);
    setQuery("");
    track("search_result_selected", href);
    onSelect?.();
    navigate(href);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") setIsOpen(false);
    if (!isOpen || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      goTo(results[Math.max(0, activeIndex)].href);

    }
  }

  return (
    <div ref={containerRef} className="relative w-full" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setIsOpen(false); }}>
      <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
      <input
        type="text"
        value={query}
        autoFocus={autoFocus}
        onChange={(e) => {
          setQuery(e.target.value);
          setActiveIndex(-1);
          setIsOpen(!!e.target.value.trim());
        }}
        onFocus={() => { loadSearch(); if (query.trim()) setIsOpen(true); }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="h-11 w-full rounded border border-muted bg-sheet pl-10 pr-3 text-base placeholder:text-muted"
        aria-label="Search calculators and articles"
        aria-expanded={isOpen}
        role="combobox"
        aria-autocomplete="list"
        aria-controls={isOpen && results.length ? listId : undefined}
        aria-activedescendant={isOpen && activeIndex >= 0 ? listId + activeIndex : undefined}
      />
      {isOpen && search && (
        <div className="absolute right-0 top-full z-50 mt-2 w-full overflow-hidden rounded border border-ink bg-sheet lg:w-[26rem]">
          {results.length === 0 ? (
            <p className="px-4 py-5 text-muted">Nothing matches “{query}”. Try a shorter word, such as “loan”.</p>
          ) : (
            <ul role="listbox" id={listId} aria-label="Search results" className="max-h-[60vh] overflow-y-auto">
              {results.map((r, i) => (
                <li role="presentation" key={r.href} className="border-b border-rule last:border-0">
                  <button
                    id={listId + i}
                    role="option"
                    tabIndex={-1}
                    aria-selected={activeIndex === i}
                    onClick={() => goTo(r.href)}
                    onMouseEnter={() => setActiveIndex(i)}
                    className={`block w-full px-4 py-3 text-left ${activeIndex === i ? "bg-brand text-on-brand" : ""}`}
                  >
                    <span className="block font-semibold">{r.title}</span>
                    <span className={`block text-sm ${activeIndex === i ? "" : "text-muted"}`}>
                      {r.type === "calculator" ? r.categoryName : "Blog"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
