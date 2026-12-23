import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Moon, Sun } from "lucide-react";
import Logo from "../brand/Logo";
import IntelligentSearchBar from "../search/IntelligentSearchBar";
import CalculatorsDropdown from "./CalculatorsDropdown";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // index.html has already applied the saved theme; this only syncs the button.
  useEffect(() => setIsDark(document.documentElement.classList.contains("dark")), []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const navLink = ({ isActive }: { isActive: boolean }) =>
    `py-2 font-semibold underline-offset-8 decoration-2 hover:underline ${isActive ? "underline" : ""}`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule bg-paper print:hidden">
        <div className="wrap flex h-16 items-center gap-6 lg:gap-9">
          <Link to="/" aria-label="RupeeUncle home"><Logo /></Link>

          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            <CalculatorsDropdown />
            <NavLink to="/blog" className={navLink}>Blog</NavLink>
            <NavLink to="/contact-us" className={navLink}>Contact</NavLink>
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <div className="mr-2 hidden w-72 lg:block xl:w-80">
              <IntelligentSearchBar shortcut placeholder="Search calculators and blog" />
            </div>
            <button onClick={toggleTheme} aria-label={isDark ? "Use light theme" : "Use dark theme"} className="flex size-11 items-center justify-center rounded hover:bg-tint">
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen} className="flex size-11 items-center justify-center rounded hover:bg-tint lg:hidden">
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
