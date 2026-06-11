"use client";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";

interface BlogCardProps {
  title: string;
  description: string;
  date: string;
  tags: string[];
  slug: string;
  index: number;
}

const tagColors: Record<string, { bg: string; text: string }> = {
  AI: { bg: "rgba(168, 85, 247, 0.1)", text: "#a855f7" },
  LLM: { bg: "rgba(59, 130, 246, 0.1)", text: "#3b82f6" },
  Python: { bg: "rgba(34, 197, 94, 0.1)", text: "#16a34a" },
  Tutorial: { bg: "rgba(249, 115, 22, 0.1)", text: "#f97316" },
  React: { bg: "rgba(66, 66, 250, 0.1)", text: "var(--color-primary)" },
  Nextjs: { bg: "rgba(107, 114, 128, 0.1)", text: "var(--color-text)" },
  CSS: { bg: "rgba(255, 107, 107, 0.1)", text: "#ff6b6b" },
  JavaScript: { bg: "rgba(255, 217, 61, 0.15)", text: "#b8860b" },
  TypeScript: { bg: "rgba(66, 66, 250, 0.1)", text: "var(--color-primary)" },
  Design: { bg: "rgba(168, 85, 247, 0.1)", text: "#a855f7" },
  RAG: { bg: "rgba(236, 72, 153, 0.1)", text: "#ec4899" },
};

export default function BlogCard({ title, description, date, tags, slug, index }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <Link
        href={`/blog/${slug}`}
        className="group block rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 transition hover:shadow-md"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
      >
        <div className="mb-3 flex flex-wrap gap-2">
          {tags.map((tag) => {
            const colors = tagColors[tag] || {
              bg: "rgba(107, 114, 128, 0.1)",
              text: "#6b7280",
            };
            return (
              <span
                key={tag}
                className="rounded-full px-3 py-1 text-xs font-medium"
                style={{ backgroundColor: colors.bg, color: colors.text }}
              >
                {tag}
              </span>
            );
          })}
        </div>
        <h2 className="mb-2 text-xl font-bold text-[var(--color-text)] transition group-hover:text-[var(--color-primary)]">
          {title}
        </h2>
        <p className="mb-3 leading-relaxed text-[var(--color-muted)]">
          {description}
        </p>
        <time className="text-sm text-[var(--color-muted)]">{date}</time>
      </Link>
    </motion.article>
  );
}
