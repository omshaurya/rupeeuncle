import { Link } from "react-router-dom";
import PageBand from "../components/ui/PageBand";
import { useSeo } from "../hooks/useSeo";

export default function NotFoundPage() {
  useSeo({
    title: "Page Not Found",
    description: "The page you're looking for doesn't exist or has moved.",
    noindex: true,
  });

  return (
    <>
      <PageBand title="Page not found" intro="This address doesn’t match any page. It may have moved, or the link may have a typo." />
      <div className="wrap flex flex-wrap gap-3 py-10">
        <Link to="/calculators" className="btn-primary">Browse all calculators</Link>
        <Link to="/" className="btn-secondary">Go to the home page</Link>
      </div>
    </>
  );
}
