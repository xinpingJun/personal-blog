import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="border-t border-[var(--color-border)]">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-primary)]"
            >
              GitHub
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-primary)]"
            >
              Twitter
            </a>
          </div>
          <p className="text-sm text-[var(--color-muted)]">{t("credit")}</p>
        </div>
        <p className="mt-4 text-center text-xs text-[var(--color-muted)]">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
