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
  const posts = await getAllPosts(locale);

  return (
    <div className="px-6 pt-28 pb-16">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <h1
          className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl"
          style={{ fontFamily: "'DM Serif Display', serif" }}
        >
          {t("title")}
        </h1>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          {posts.length} {locale === "zh" ? "篇文章" : "posts"}
        </p>

        {/* Divider */}
        <div className="my-8 h-px bg-[var(--color-border)]" />

        {/* Posts */}
        {posts.length === 0 ? (
          <p className="text-center text-sm text-[var(--color-muted)]">{t("no_posts")}</p>
        ) : (
          <div className="space-y-5">
            {posts.map((post, i) => (
              <BlogCard key={post.slug} {...post} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
