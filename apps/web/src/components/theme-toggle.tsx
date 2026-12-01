"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type ThemeMode = "light" | "dark";

export function ThemeToggle({
  className = "",
  showTooltip = true,
}: {
  className?: string;
  showTooltip?: boolean;
}) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = (localStorage.getItem("nusa_theme") as ThemeMode | null);
    const current = stored === "light" ? "light" : "dark";

    setTheme(current);

    const onStorage = (e: StorageEvent) => {
      if (e.key === "nusa_theme" && e.newValue) {
        setTheme(e.newValue === "dark" ? "dark" : "light");
      }
    };

    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<ThemeMode>).detail;
      if (detail === "light" || detail === "dark") {
        setTheme(detail);
      }
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("nusa-theme-change", onCustom);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("nusa-theme-change", onCustom);
    };
  }, []);

  const toggle = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("nusa_theme", next);
    } catch {
      // storage unavailable
    }

    document.documentElement.setAttribute("data-theme", next);
    if (next === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    window.dispatchEvent(new CustomEvent<ThemeMode>("nusa-theme-change", { detail: next }));
  };

  const isDark = mounted ? theme === "dark" : false;
  const tooltipText = isDark
    ? "Mode Gelap Aktif (Klik untuk Mode Terang)"
    : "Mode Terang Aktif (Klik untuk Mode Gelap)";

  return (
    <div className="theme-toggle-wrapper">
      <button
        aria-label={tooltipText}
        className={`theme-toggle-btn ${className}`}
        onClick={toggle}
        title={tooltipText}
        type="button"
      >
        {isDark ? (
          <Sun className="theme-toggle-icon sun-icon" style={{ width: 15, height: 15 }} />
        ) : (
          <Moon className="theme-toggle-icon moon-icon" style={{ width: 15, height: 15 }} />
        )}
        <span className="theme-toggle-label">{isDark ? "Terang" : "Gelap"}</span>
      </button>

      {showTooltip && (
        <span className="theme-toggle-tooltip" role="tooltip">
          {tooltipText}
        </span>
      )}
    </div>
  );
}
