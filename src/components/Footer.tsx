import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)]">
      <div className="mx-auto max-w-2xl px-6 py-12 sm:py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <span
              className="text-lg font-bold tracking-tight text-[var(--color-text)]"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              AI Blog
            </span>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              {t("credit")}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
              {t("nav")}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/blog" className="text-sm text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]">
                  {t("blog")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]">
                  {t("about")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Meta */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
              {t("info")}
            </h4>
            <ul className="space-y-2">
              <li className="text-sm text-[var(--color-muted)]">
                &copy; {year}
              </li>
              <li className="text-sm text-[var(--color-muted)]">
                RSS
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[var(--color-border)]">
          <p className="text-xs text-[var(--color-muted)] opacity-50">
            {t("colophon")}
          </p>
        </div>
      </div>
    </footer>
  );
}
