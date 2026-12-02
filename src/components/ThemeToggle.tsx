"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

export function applyTheme(next: Theme) {
  document.documentElement.setAttribute("data-theme", next);
  document.documentElement.classList.toggle("dark", next === "dark");
  document.documentElement.style.colorScheme = next;
  try {
    window.localStorage.setItem("theme", next);
  } catch {
    // Ignore storage access errors in restricted contexts.
  }
  window.dispatchEvent(new CustomEvent("theme-change", { detail: next }));
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const syncFromDom = () => {
      const current =
        document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      setTheme(current);
    };

    syncFromDom();
    setMounted(true);

    const handleThemeEvent = (event: Event) => {
      const custom = event as CustomEvent<Theme>;
      if (custom.detail === "light" || custom.detail === "dark") {
        setTheme(custom.detail);
      } else {
        syncFromDom();
      }
    };

    window.addEventListener("theme-change", handleThemeEvent);
    return () => window.removeEventListener("theme-change", handleThemeEvent);
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={mounted ? `Switch to ${theme === "dark" ? "light" : "dark"} mode` : "Toggle color theme"}
      title={mounted ? `Switch to ${theme === "dark" ? "light" : "dark"} mode` : "Toggle theme"}
      className="theme-toggle-btn transition-colors duration-200"
    >
      {mounted && theme === "light" ? (
        <Moon size={15} aria-hidden="true" />
      ) : (
        <Sun size={15} aria-hidden="true" />
      )}
    </button>
  );
}
