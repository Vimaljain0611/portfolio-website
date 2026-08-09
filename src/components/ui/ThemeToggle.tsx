"use client";

// src/components/ui/ThemeToggle.tsx
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      setTheme("light");
      document.documentElement.classList.add("light");
    } else {
      setTheme("dark");
      document.documentElement.classList.remove("light");
    }
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);

    if (nextTheme === "light") {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
  }

  if (!mounted) {
    return (
      <div className="w-16 h-7 font-mono text-[11px] border border-muted/30 rounded px-2.5 py-1 text-muted opacity-0">
        [ dark ]
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="font-mono text-[11px] tracking-wide px-2.5 py-1 rounded border border-muted/30 text-muted hover:border-paper/40 hover:text-paper transition-all duration-150 flex items-center gap-1.5 bg-ink-soft/40"
    >
      <span>{theme === "dark" ? "☾" : "☼"}</span>
      <span>{theme === "dark" ? "Dark" : "Light"}</span>
    </button>
  );
}
