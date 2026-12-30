"use client";

import { Moon, Sun } from "lucide-react";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark theme"
      className="grid size-11 place-items-center text-muted transition-colors hover:text-ink"
    >
      <Moon aria-hidden className="size-4.5 dark:hidden" strokeWidth={1.5} />
      <Sun aria-hidden className="hidden size-4.5 dark:block" strokeWidth={1.5} />
    </button>
  );
}
