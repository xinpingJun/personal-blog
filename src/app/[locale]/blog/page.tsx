import { getTranslations } from "next-intl/server";
import BlogCard from "@/components/BlogCard";
import { getAllPosts } from "@/lib/posts";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  const posts = getAllPosts(locale);

  return (
    <div className="px-6 pt-28 pb-16">
      <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">
        {t("title")}
      </h1>
      <p className="mb-8 text-gray-500 dark:text-gray-400">
        {posts.length} {locale === "zh" ? "篇文章" : "posts"}
      </p>
      {posts.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400">{t("no_posts")}</p>
      ) : (
        <div className="space-y-6">
          {posts.map((post, i) => (
            <BlogCard key={post.slug} {...post} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
