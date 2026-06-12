"use client";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";

const navItems = [
  { href: '/skills', key: 'skills' },
  { href: "/blog", key: "blog" },
  { href: "/about", key: "about" },
];

export default function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--color-border)] bg-[var(--color-blurred-bg)] backdrop-blur-xl shadow-xs"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-2xl items-center justify-between px-6 h-16 sm:h-18">
        {/* Brand */}
        <BrandLogo />

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-1.5 text-sm tracking-wide transition-all duration-200 ${
                  isActive
                    ? "text-[var(--color-accent)] font-medium"
                    : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
          <div className="ml-2 flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}

function BrandLogo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <span className="inline-flex items-center justify-center rounded-md bg-[var(--color-accent)] px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-white transition-opacity group-hover:opacity-90">
        AI
      </span>
      <span className="hidden text-sm font-medium text-[var(--color-text)] transition-colors group-hover:text-[var(--color-accent)] sm:inline">/blog</span>
    </Link>
  );
}
