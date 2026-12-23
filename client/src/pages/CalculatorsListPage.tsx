import { Link, useParams, useSearchParams } from "react-router-dom";
import CalculatorRow from "../components/calculators/CalculatorRow";
import PageBand from "../components/ui/PageBand";
import { CALCULATOR_COUNT, CATEGORIES } from "../data/categories";
import { BreadcrumbData, ListData } from "../components/JsonLd";
import { useSeo } from "../hooks/useSeo";

export default function CalculatorsListPage() {
  const [searchParams] = useSearchParams();
  const { category } = useParams();
  const active = category ?? searchParams.get("category");
  const current = CATEGORIES.find(c => c.slug === active);

  const heading = current ? (current.slug === "loans" ? "Loan" : current.name) + " Calculators" : "All Financial Calculators";
  const intro = current
    ? `Explore ${current.calculators.length} free calculators. ${current.blurb}`
    : `Compare ${CALCULATOR_COUNT} free tools for investments, loans, banking, tax, personal finance, insurance and business in India.`;
  useSeo({
    title: heading + " for India",
    description: intro,
    canonicalPath: current ? "/calculators/category/" + current.slug : "/calculators",
    noindex: !!active && !current,
  });

  const tab = "flex min-h-11 items-center whitespace-nowrap rounded px-4 font-semibold";

  const path = current ? "/calculators/category/" + current.slug : "/calculators";
  return (
    <>
      {(current || !active) && <>
        <ListData name={heading} path={path} items={(current ? [current] : CATEGORIES).flatMap(({ calculators }) => calculators.map(({ name, slug }): [string, string] => [name, "/calculators/" + slug]))} />
        <BreadcrumbData items={[["Calculators", "/calculators"], ...(current ? [[current.name, path] as [string, string]] : [])]} />
      </>}
      <PageBand title={heading} intro={intro} category={current?.slug} trail={[{ label: "Home", to: "/" }, ...(current ? [{ label: "Calculators", to: "/calculators" }] : [])]} />
      <div className="wrap">
        <nav aria-label="Calculator categories" className="-mx-5 flex gap-1 overflow-x-auto px-5 py-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          <Link to="/calculators" aria-current={!active ? "page" : undefined} className={`${tab} ${!active ? "bg-ink text-paper" : "hover:bg-tint"}`}>All</Link>
          {CATEGORIES.map(({ slug, name }) => (
            <Link key={slug} to={"/calculators/category/" + slug} aria-current={active === slug ? "page" : undefined} className={`${tab} ${active === slug ? "bg-ink text-paper" : "hover:bg-tint"}`}>
              {name}
            </Link>
          ))}
        </nav>

        {active && !current && (
          <p className="py-16 text-lg">There’s no category called “{active}”. <Link to="/calculators" className="link">View all calculators</Link></p>
        )}

        {(active ? CATEGORIES.filter(c => c === current) : CATEGORIES).map(({ slug, name, blurb, calculators }) => (
          <section key={slug} id={slug} className={current ? "pt-4" : "grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 pt-14 lg:grid-cols-[17rem_minmax(0,1fr)]"}>
            {!current && (
              <div data-cat={slug} className="self-start rounded bg-cat p-5 text-on-cat lg:sticky lg:top-20">
                <h2 className="text-2xl font-extrabold">{name}</h2>
                <p className="mt-1 leading-snug">{blurb}</p>
              </div>
            )}
            <ul className="border-t border-ink">
              {calculators.map(calc => (
                <CalculatorRow key={calc.slug} slug={calc.slug} name={calc.name} shortDescription={calc.shortDescription} category={slug} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
