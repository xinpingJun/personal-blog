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
  const posts = getAllPosts(locale);

  if (posts.length === 0) {
    return (
      <section className="px-6 pb-16 text-center">
        <p className="text-gray-500 dark:text-gray-400">{t("no_posts")}</p>
      </section>
    );
  }

  const displayPosts = showViewAll ? posts.slice(0, 3) : posts;

  return (
    <section className="px-6 pb-16">
      <h2 className="mb-8 text-2xl font-bold text-gray-900 dark:text-white">
        {t("title")}
      </h2>
      <div className="space-y-6">
        {displayPosts.map((post, i) => (
          <BlogCard key={post.slug} {...post} index={i} />
        ))}
      </div>
      {showViewAll && posts.length > 3 && (
        <div className="mt-8 text-center">
          <Link
            href="/blog"
            className="inline-block rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition-all hover:border-purple-400 hover:text-purple-600 dark:border-gray-600 dark:text-gray-300 dark:hover:border-purple-400 dark:hover:text-purple-400"
          >
            {t("read_more")}
          </Link>
        </div>
      )}
    </section>
  );
}
