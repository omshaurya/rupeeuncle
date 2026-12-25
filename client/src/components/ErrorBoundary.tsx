import { Component, type ReactNode } from "react";

const RELOADED = "rupeeuncle_reloaded_at";

/** After a release, pages that are still open ask for files that no longer exist. */
const isMissingFile = (error: unknown) =>
  /dynamically imported module|importing a module script|preload CSS/i.test(String((error as Error)?.message));

/** Reloads to fetch the current files. Not twice within a minute, so it can't go round in circles. */
function reloadOnce() {
  try {
    if (!navigator.onLine || Date.now() - Number(sessionStorage.getItem(RELOADED)) < 60_000) return;
    sessionStorage.setItem(RELOADED, String(Date.now()));
    location.reload();
  } catch { /* Storage is blocked: the visitor can reload with the button. */ }
}

interface Props {
  children: ReactNode;
  /** Shown instead of the children after an error. Without it, the whole page is replaced. */
  fallback?: ReactNode;
}

/** Without this, React answers any error with a blank page. */
export default class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    if (!this.props.fallback && isMissingFile(error)) reloadOnce();
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return this.props.fallback ?? (
      <main className="wrap py-20" role="alert">
        <h1 className="text-4xl font-extrabold">This page didn’t load</h1>
        <p className="mt-3 text-lg text-muted">Check your connection, then try again.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={() => location.reload()} className="btn-primary">Try again</button>
          <a href="/" className="btn-secondary">Go to the home page</a>
        </div>
      </main>
    );
  }
}
