import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { getPostBySlug } from "@/lib/posts";

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  const post = getPostBySlug(slug, locale);

  if (!post) notFound();

  return (
    <article className="px-6 pt-28 pb-16">
      <Link
        href="/blog"
        className="mb-8 inline-block text-sm font-medium text-purple-600 hover:text-purple-500 dark:text-purple-400"
      >
        {t("back")}
      </Link>

      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
          {post.title}
        </h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <time>{post.date}</time>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag: string) => (
            <span
              key={tag}
              className="rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700 dark:bg-purple-900/30 dark:text-purple-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="prose prose-gray max-w-none leading-relaxed dark:prose-invert">
        <p className="text-lg leading-8 text-gray-700 dark:text-gray-300">
          {post.content}
        </p>
      </div>
    </article>
  );
}
