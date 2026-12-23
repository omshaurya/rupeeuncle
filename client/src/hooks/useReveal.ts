import { useEffect } from "react";

/**
 * Brings [data-reveal] blocks into place as they are scrolled to. Blocks that are already
 * on screen when they appear are left alone, so nothing a reader can see ever disappears.
 */
export function useReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new WeakSet<Element>();
    const show = (element: HTMLElement) => {
      delete element.dataset.hidden;
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver(entries => {
      let shown = 0;
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        // Anything jumped past, for example with a link to a section, is shown as well.
        if (!isIntersecting && boundingClientRect.top > 0) continue;
        const element = target as HTMLElement;
        element.style.setProperty("--reveal-delay", Math.min(shown++, 6) * 60 + "ms");
        show(element);
      }
    }, { rootMargin: "0px 0px -6% 0px" });

    const collect = () => {
      for (const element of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
        if (seen.has(element)) continue;
        seen.add(element);
        if (element.getBoundingClientRect().top < innerHeight) continue;
        element.dataset.hidden = "";
        observer.observe(element);
      }
    };
    collect();
    // Pages load after this runs, and lists change while filtering.
    const changes = new MutationObserver(collect);
    changes.observe(document.getElementById("main")!, { childList: true, subtree: true });
    // Tabbing into a block that is still waiting has to show it.
    const focus = (event: FocusEvent) => {
      const element = (event.target as Element).closest<HTMLElement>("[data-hidden]");
      if (element) show(element);
    };
    document.addEventListener("focusin", focus);
    return () => {
      observer.disconnect();
      changes.disconnect();
      document.removeEventListener("focusin", focus);
      document.querySelectorAll<HTMLElement>("[data-hidden]").forEach(element => delete element.dataset.hidden);
    };
  }, []);
}
