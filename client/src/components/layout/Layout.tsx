import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { useReveal } from "../../hooks/useReveal";

export default function Layout() {
  useReveal();
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only rounded bg-ink px-4 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
