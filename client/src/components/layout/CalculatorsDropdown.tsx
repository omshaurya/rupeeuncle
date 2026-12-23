import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { CALCULATOR_COUNT, CATEGORIES } from "../../data/categories";

export default function CalculatorsDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => setIsOpen(false), [pathname]);
  useEffect(() => {
    if (!isOpen) return;
    const outside = (e: Event) => {
      if (!container.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      container.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [isOpen]);

  return (
    <div ref={container} className="relative">
      <button
        onClick={() => setIsOpen(open => !open)}
        aria-expanded={isOpen}
        className={`flex items-center gap-1 py-2 font-semibold decoration-2 underline-offset-8 hover:underline ${pathname.startsWith("/calculators") ? "underline" : ""}`}
      >
        Calculators
        <ChevronDown size={17} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute -left-4 top-full mt-3 w-72 overflow-hidden rounded border border-ink bg-sheet">
          {CATEGORIES.map(({ slug, name, calculators }) => (
            <Link
              key={slug}
              to={`/calculators/category/${slug}`}
              data-cat={slug}
              className="group flex items-stretch border-b border-rule font-semibold"
            >
              <span className="w-3 bg-cat transition-[width] duration-200 group-hover:w-6" />
              <span className="flex-1 px-4 py-3">{name}</span>
              <span className="px-4 py-3 font-normal tabular-nums text-muted">{calculators.length}</span>
            </Link>
          ))}
          <Link to="/calculators" className="block px-7 py-3 font-semibold hover:bg-tint">All {CALCULATOR_COUNT} calculators</Link>
        </div>
      )}
    </div>
  );
}
