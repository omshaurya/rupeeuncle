import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface Props {
  slug: string;
  name: string;
  shortDescription: string;
  category?: string;
}

export default function CalculatorRow({ slug, name, shortDescription, category }: Props) {
  return (
    <li data-reveal data-cat={category} className="border-b border-rule">
      <Link
        to={`/calculators/${slug}`}
        className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-4 transition-[padding,background-color,color] duration-200 hover:bg-cat hover:px-4 hover:text-on-cat focus-visible:bg-cat focus-visible:px-4 focus-visible:text-on-cat md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto]"
      >
        <span className="text-lg font-bold leading-snug">{name}</span>
        <ArrowRight size={20} className="transition-transform duration-200 group-hover:translate-x-1 md:order-last" />
        <span className="col-span-2 leading-snug text-muted group-hover:text-on-cat group-focus-visible:text-on-cat md:col-span-1">{shortDescription}</span>
      </Link>
    </li>
  );
}
