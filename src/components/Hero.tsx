"use client";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative px-6 pt-36 pb-24 sm:pt-44 sm:pb-32">
      {/* Refined background — barely-there warmth */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/4 top-1/3 h-96 w-96 rounded-full opacity-[0.025]"
          style={{ background: "radial-gradient(circle, var(--color-accent) 0%, transparent 65%)" }}
        />
      </div>

      <div className="relative mx-auto max-w-2xl">
        {/* Greeting — editorial eybrow */}
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.15em] text-[var(--color-muted)]">
          {t("greeting")}
        </p>

        {/* Main heading — large, refined serif */}
        <h1
          className="text-5xl font-bold leading-[1.1] tracking-tight text-[var(--color-text)] sm:text-6xl lg:text-7xl"
          style={{ fontFamily: "'DM Serif Display', serif" }}
        >
          {t("name")}
        </h1>

        {/* Decorative rule */}
        <div className="mt-8 h-px w-16 bg-[var(--color-accent)]" />

        {/* Subtitle */}
        <p className="mt-8 max-w-lg text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
          {t("subtitle")}
        </p>

        {/* CTA buttons */}
        <div className="mt-10 flex items-center gap-5">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-white transition-all hover:brightness-110"
          >
            {t("cta")}
            <span className="text-sm transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
          <Link
            href="/about"
            className="rounded-lg border border-[var(--color-border)] px-6 py-3 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-muted)]"
          >
            {t("cta_about")}
          </Link>
        </div>
      </div>
    </section>
  );
}
