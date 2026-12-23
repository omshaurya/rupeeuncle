import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import IntelligentSearchBar from "../search/IntelligentSearchBar";
import Logo from "../brand/Logo";
import { CALCULATOR_COUNT, CATEGORIES } from "../../data/categories";

/** A native dialog, so focus stays inside and Escape closes it. */
export default function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const element = dialog.current;
    element?.showModal();
    document.body.style.overflow = "hidden";
    // The menu button disappears on wide screens, so the open menu has to as well.
    const wide = matchMedia("(min-width: 64rem)");
    const close = () => wide.matches && onClose();
    wide.addEventListener("change", close);
    return () => {
      element?.close();
      document.body.style.overflow = "";
      wide.removeEventListener("change", close);
    };
  }, [isOpen, onClose]);

  return (
    <dialog ref={dialog} onClose={onClose} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-paper text-ink">
      {isOpen && <>
        <div className="wrap flex h-16 items-center justify-between border-b border-rule">
          <Logo />
          <button onClick={onClose} aria-label="Close menu" className="flex size-11 items-center justify-center rounded hover:bg-tint">
            <X size={24} />
          </button>
        </div>
        <div className="wrap py-6">
          <IntelligentSearchBar onSelect={onClose} placeholder="Search calculators and blog" />
          <nav aria-label="Menu" className="mt-6">
            <ul className="overflow-hidden rounded border border-rule">
              {CATEGORIES.map(({ slug, name, calculators }) => (
                <li key={slug} data-cat={slug} className="border-b border-rule last:border-0">
                  <Link to={`/calculators/category/${slug}`} onClick={onClose} className="flex items-stretch text-lg font-semibold">
                    <span className="w-3 bg-cat" />
                    <span className="flex-1 px-4 py-3">{name}</span>
                    <span className="px-4 py-3 font-normal tabular-nums text-muted">{calculators.length}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid text-lg font-semibold">
              <Link to="/calculators" onClick={onClose} className="py-3">All {CALCULATOR_COUNT} calculators</Link>
              <Link to="/blog" onClick={onClose} className="py-3">Blog</Link>
              <Link to="/contact-us" onClick={onClose} className="py-3">Contact</Link>
              <Link to="/about-us" onClick={onClose} className="py-3">About</Link>
            </div>
          </nav>
        </div>
      </>}
    </dialog>
  );
}
