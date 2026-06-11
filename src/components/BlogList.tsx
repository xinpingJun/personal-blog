import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import BlogCard from "./BlogCard";
import { getAllPosts } from "@/lib/posts";

export default async function BlogList({
  locale,
  showViewAll = false,
}: {
  locale: string;
  showViewAll?: boolean;
}) {
  const t = await getTranslations({ locale, namespace: "blog" });
  const posts = await getAllPosts(locale);

  if (posts.length === 0) {
    return (
      <section className="px-6 pb-16 text-center">
        <p className="text-sm text-[var(--color-muted)]">{t("no_posts")}</p>
      </section>
    );
  }

  const displayPosts = showViewAll ? posts.slice(0, 3) : posts;

  return (
    <section className="px-6 pb-16">
      <h2
        className="mb-8 text-2xl font-semibold text-[var(--color-text)]"
        style={{ fontFamily: "'DM Serif Display', serif" }}
      >
        {t("title")}
      </h2>
      <div className="space-y-4">
        {displayPosts.map((post, i) => (
          <BlogCard key={post.slug} {...post} index={i} />
        ))}
      </div>
      {showViewAll && posts.length > 3 && (
        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border)] px-5 py-2.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            {t("read_more")} <span>&rarr;</span>
          </Link>
        </div>
      )}
    </section>
  );
}
