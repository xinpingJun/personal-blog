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

const tagColors: Record<string, string> = {
  React: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  Nextjs: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  CSS: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
  JavaScript: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300",
  TypeScript: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  Design: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  Tutorial: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
};

export default function BlogCard({ title, description, date, tags, slug, index }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link
        href={`/blog/${slug}`}
        className="group block rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-purple-300 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900 dark:hover:border-purple-700 dark:hover:shadow-purple-900/20"
      >
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <time>{date}</time>
        </div>
        <h3 className="mt-2 text-xl font-bold text-gray-900 transition-colors group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-400">
          {title}
        </h3>
        <p className="mt-2 leading-relaxed text-gray-600 dark:text-gray-400">
          {description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                tagColors[tag] || "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </motion.article>
  );
}
