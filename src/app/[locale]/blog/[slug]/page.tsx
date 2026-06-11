import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { getPostBySlug } from "@/lib/posts";
import { MarkdownContent } from "@/components/MarkdownContent";

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  const post = await getPostBySlug(slug, locale);

  if (!post) notFound();

  return (
    <article className="px-6 pt-28 pb-16">
      <div className="mx-auto max-w-2xl">
        {/* Back link */}
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
        >
          &larr; {t("back")}
        </Link>

        <header className="mb-10">
          {/* Title */}
          <h1
            className="text-3xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-4xl"
            style={{ fontFamily: "'DM Serif Display', serif" }}
          >
            {post.title}
          </h1>

          {/* Meta row */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <time className="text-sm text-[var(--color-muted)] opacity-60">{post.date}</time>
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="rounded-md px-2 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: "color-mix(in srgb, var(--color-accent) 12%, transparent)",
                    color: "var(--color-accent)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Divider */}
        <div className="mb-10 h-px bg-[var(--color-border)]" />

        {/* Content */}
        <div className="prose prose-gray max-w-none dark:prose-invert">
          <MarkdownContent content={post.content} />
        </div>
      </div>
    </article>
  );
}
