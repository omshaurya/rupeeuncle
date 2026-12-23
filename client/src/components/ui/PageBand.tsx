import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Engraving from "../brand/Engraving";

interface Props {
  title: string;
  intro?: ReactNode;
  category?: string;
  /** A drawing for the right-hand side, from tablet width up. */
  art?: ReactNode;
  trail?: { label: string; to: string }[];
}

/** The coloured strip at the top of a page, in the category's banknote colour. */
export default function PageBand({ title, intro, category, art, trail = [] }: Props) {
  return (
    <header data-cat={category} className="relative overflow-hidden bg-cat text-on-cat print:bg-transparent">
      {!art && <Engraving figure={category ?? "investment"} className="absolute -right-24 top-1/2 w-[26rem] -translate-y-1/2 opacity-45 max-sm:-right-56 max-sm:opacity-30 sm:right-4 sm:w-[34rem] lg:right-16" />}
      <div className="wrap relative py-10 sm:py-14">
        {trail.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 print:hidden">
            <ol className="flex flex-wrap gap-x-2 font-semibold">
              {trail.map(({ label, to }, i) => (
                <li key={to} className="flex gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  <Link to={to} className="underline decoration-1 underline-offset-4 hover:decoration-2">{label}</Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="flex items-center justify-between gap-10">
          <div className="min-w-0">
            <h1 key={title} className="rise max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
            {intro && <p className="mt-4 max-w-xl text-lg leading-snug">{intro}</p>}
          </div>
          {art && <div className="hidden w-64 shrink-0 md:block lg:w-80">{art}</div>}
        </div>
      </div>
    </header>
  );
}
