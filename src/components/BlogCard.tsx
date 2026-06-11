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
  React: { bg: "rgba(66, 66, 250, 0.1)", text: "var(--color-primary)" },
  Nextjs: { bg: "rgba(107, 114, 128, 0.1)", text: "var(--color-text)" },
  CSS: { bg: "rgba(255, 107, 107, 0.1)", text: "#ff6b6b" },
  JavaScript: { bg: "rgba(255, 217, 61, 0.15)", text: "#b8860b" },
  TypeScript: { bg: "rgba(66, 66, 250, 0.1)", text: "var(--color-primary)" },
  Design: { bg: "rgba(168, 85, 247, 0.1)", text: "#a855f7" },
  Tutorial: { bg: "rgba(34, 197, 94, 0.1)", text: "#16a34a" },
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
        className="group relative block overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
      >
        {/* Hover gradient overlay */}
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: "linear-gradient(135deg, var(--color-primary) 0%, transparent 50%)",
            opacity: 0.03,
          }}
        />

        <div className="relative">
          <div className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
            <time>{date}</time>
          </div>
          <h3 className="mt-2 text-xl font-bold transition-colors duration-300 group-hover:text-[var(--color-primary)] sm:text-2xl">
            {title}
          </h3>
          <p className="mt-3 leading-relaxed text-[var(--color-muted)]">
            {description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {tags.map((tag) => {
              const color = tagColors[tag] || { bg: "rgba(107, 114, 128, 0.1)", text: "var(--color-muted)" };
              return (
                <span
                  key={tag}
                  className="rounded-full px-3 py-1 text-xs font-medium"
                  style={{ background: color.bg, color: color.text }}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
