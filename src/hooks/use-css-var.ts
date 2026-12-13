import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  // Theme switches toggle the `class` attribute on <html>
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "style"],
  });
  return () => observer.disconnect();
}

/** Reads a CSS custom property (design token) and re-renders when the theme changes. */
export function useCssVar(name: string, fallback = "#888888") {
  return useSyncExternalStore(
    subscribe,
    () =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() ||
      fallback,
    () => fallback
  );
}
