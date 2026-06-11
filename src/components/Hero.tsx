"use client";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="gradient-blob -left-32 -top-32 h-96 w-96" style={{ background: "var(--color-primary)", opacity: 0.12 }} />
      <div className="gradient-blob -right-32 -bottom-32 h-80 w-80" style={{ background: "#22d3ee", opacity: 0.1 }} />
      <div className="gradient-blob left-1/3 top-1/2 h-64 w-64" style={{ background: "#a78bfa", opacity: 0.08 }} />

      <div className="relative mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-1.5 text-sm text-[var(--color-muted)]"
        >
          <span className="text-base">🤖</span>
          {t("greeting")}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
          style={{ fontFamily: "'Sriracha', cursive" }}
        >
          <span className="text-[var(--color-primary)]">{t("name")}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-muted)]"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          <Link
            href="/blog"
            className="group relative inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
            style={{ background: "var(--color-primary)" }}
          >
            {t("cta")}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="/about"
            className="rounded-xl border border-[var(--color-border)] px-6 py-3 text-sm font-semibold text-[var(--color-text)] transition-all hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            {t("cta_about")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
