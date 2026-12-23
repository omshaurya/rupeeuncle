declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

// Keep development and previews out of the production property.
export function startAnalytics() {
  if (location.hostname !== "www.rupeeuncle.com") return;
  const id = "G-S5FRPR0HW5";
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer!.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id, { page_location: location.origin + location.pathname });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(script);
}

// Record only the tool or destination. Never send input values or free-text searches.
export function track(event: "calculator_used" | "share" | "search_result_selected" | "report_download", item: string) {
  window.gtag?.("event", event, { item_id: item, page_location: location.origin + location.pathname });
}
