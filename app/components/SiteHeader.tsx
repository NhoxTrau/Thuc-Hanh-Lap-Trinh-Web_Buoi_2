"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";

type SectionNavItem = {
  label: string;
  type: "section";
  id: string;
  fallbackPath?: string;
};

type PageNavItem = {
  label: string;
  type: "page";
  href: string;
};

type NavItem = SectionNavItem | PageNavItem;

const NAV_ITEMS: NavItem[] = [
  { label: "Giới thiệu", type: "section", id: "about" },
  { label: "Dự án", type: "section", id: "projects" },
  { label: "Blog", type: "section", id: "blog", fallbackPath: "/blog" },
  { label: "Liên hệ", type: "section", id: "contact" }
];

const MOBILE_BREAKPOINT = 900;

export default function SiteHeader({
  compact = false,
  children
}: {
  compact?: boolean;
  children?: ReactNode;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const closeOnResize = () => {
        if (window.innerWidth > MOBILE_BREAKPOINT) {
          setIsOpen(false);
        }
      };
      window.addEventListener("resize", closeOnResize);
      return () => window.removeEventListener("resize", closeOnResize);
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const items = useMemo(() => NAV_ITEMS, []);

  return (
    <header
      className={`site-header${compact ? " site-header--compact" : ""}`}
      id="top"
    >
      <nav className="nav" aria-label="Chuyển hướng chính">
        <Link className="logo" href="/">
          Minh Thiện
        </Link>
        <button
          className="nav__toggle"
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
        >
          <span className="nav__toggle-bar" />
          <span className="sr-only">Mở điều hướng</span>
        </button>
        <ul
          className="nav__links"
          id="primary-navigation"
          data-open={isOpen ? "true" : undefined}
        >
          {items.map((item) => {
            const href =
              item.type === "page"
                ? item.href
                : isHome
                ? `#${item.id}`
                : item.fallbackPath ?? `/#${item.id}`;

            const isActive =
              item.type === "page"
                ? pathname === item.href
                : !isHome && item.fallbackPath
                ? pathname === item.fallbackPath
                : false;

            return (
              <li key={item.label}>
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    if (window.innerWidth <= MOBILE_BREAKPOINT) {
                      setIsOpen(false);
                    }
                  }}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      {children}
    </header>
  );
}
