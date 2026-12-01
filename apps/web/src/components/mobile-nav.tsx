"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, User, ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

interface NavItem {
  href: string;
  label: string;
}

interface MobileNavProps {
  navigation: NavItem[];
}

export function MobileNav({ navigation }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  // Close when pathname changes (user navigated to a new page)
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close when clicking outside or pressing Escape
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div className="mobile-nav-root" ref={menuRef}>
      <button
        type="button"
        className="mobile-nav-toggle-btn"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X style={{ width: 22, height: 22 }} />
        ) : (
          <Menu style={{ width: 22, height: 22 }} />
        )}
      </button>

      {isOpen && (
        <div
          className="mobile-nav-drawer-backdrop"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="mobile-nav-drawer-panel page-slide-up-fade"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="mobile-drawer-header">
              <span className="mobile-drawer-title">Menu SPMB 2027/2028</span>
              <button
                type="button"
                className="mobile-drawer-close"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup"
              >
                <X style={{ width: 18, height: 18 }} />
              </button>
            </div>

            <nav className="mobile-drawer-links" aria-label="Navigasi HP">
              {navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    href={item.href}
                    key={item.href}
                    className={`mobile-nav-link ${isActive ? "active" : ""}`}
                    onClick={() => setIsOpen(false)}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="mobile-active-dot" />}
                  </Link>
                );
              })}

              {/* DASHBOARD ADMIN LINK (KINI BISA DIAKSES DI HP) */}
              <Link
                href="/admin"
                className={`mobile-nav-link admin-link ${pathname === "/admin" ? "active" : ""}`}
                onClick={() => setIsOpen(false)}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <User style={{ width: 16, height: 16, color: "#38bdf8" }} />
                  <span>Dashboard Admin SPMB</span>
                </div>
              </Link>
            </nav>

            <div className="mobile-drawer-footer">
              <div className="mobile-drawer-theme-row">
                <span className="theme-row-label">Mode Tampilan:</span>
                <ThemeToggle showTooltip={false} />
              </div>

              <Link
                href="/pendaftaran"
                className="button button-primary mobile-drawer-cta"
                onClick={() => setIsOpen(false)}
              >
                <span>Info Pendaftaran SPMB</span>
                <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
