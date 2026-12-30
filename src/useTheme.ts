import { useLayoutEffect, useState } from "react";
import { useMediaQuery } from "./useMediaQuery";

export type Theme = "light" | "dark";

// index.html reads it too, before the first paint.
const storageKey = "stage-plot-builder:theme";

function loadTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // The theme still changes, until the page is closed.
  }
}

/** The device's theme, until another one is chosen. */
export function useTheme() {
  const [chosen, setChosen] = useState(loadTheme);
  const isDeviceDark = useMediaQuery("(prefers-color-scheme: dark)");
  const theme = chosen ?? (isDeviceDark ? "dark" : "light");

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setChosen(next);
    saveTheme(next);
  }

  return { theme, toggleTheme };
}
