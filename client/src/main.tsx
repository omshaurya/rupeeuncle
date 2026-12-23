import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/globals.css";
import { startAnalytics } from "./utils/analytics";

const root = document.getElementById("root")!;
const app = <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>;

// Shared inputs and legacy filters can intentionally differ from the static page.
if (root.dataset.path === location.pathname && !location.search && !location.hash.startsWith("#inputs=")) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
startAnalytics();
