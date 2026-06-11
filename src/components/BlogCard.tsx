"use client";
import { Link } from "@/i18n/navigation";

interface BlogCardProps {
  title: string;
  description: string;
  date: string;
  tags: string[];
  slug: string;
  index: number;
}

const tagColors: Record<string, string> = {
  AI: "#d97706",
  LLM: "#2563eb",
  Python: "#059669",
  Tutorial: "#d97706",
  React: "#2563eb",
  Nextjs: "#57534e",
  CSS: "#dc2626",
  JavaScript: "#ca8a04",
  TypeScript: "#2563eb",
  Design: "#9333ea",
  RAG: "#be185d",
};

function getTagStyle(tag: string) {
  const color = tagColors[tag] || "#78716c";
  return { backgroundColor: `${color}12`, color };
}

export default function BlogCard({ title, description, date, tags, slug, index }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="group block rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-6 py-6 transition-all duration-300 hover:border-[var(--color-accent)] hover:shadow-sm hover:-translate-y-0.5"
      style={{
        animation: `fadeIn 0.4s ease-out both`,
        animationDelay: `${index * 0.06}s`,
      }}
    >
      <article>
        {/* Date as quiet eybrow */}
        <time className="text-xs text-[var(--color-muted)] opacity-50">{date}</time>

        {/* Title */}
        <h2
          className="mt-1.5 text-lg font-semibold leading-snug text-[var(--color-text)] transition-colors group-hover:text-[var(--color-accent)]"
          style={{ fontFamily: "'DM Serif Display', serif" }}
        >
          {title}
        </h2>

        {/* Description */}
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)] line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md px-2 py-0.5 text-[11px] font-medium"
              style={getTagStyle(tag)}
            >
              {tag}
            </span>
          ))}
        </div>
      </article>
    </Link>
  );
}
