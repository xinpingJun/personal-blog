import { getTranslations } from "next-intl/server";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  const skills = [
    "LLM", "RAG", "AI Agents",
    "Python", "TypeScript", "Next.js",
    "LangChain", "Vector DBs", "Fine-tuning",
    "Prompt Engineering", "Computer Vision",
  ];

  return (
    <div className="px-6 pt-28 pb-16">
      <div className="mx-auto max-w-2xl">
        {/* Decorative accent bar */}
        <div className="mb-6 h-1 w-12 rounded-full bg-[var(--color-accent)]" />

        {/* Title */}
        <h1
          className="text-4xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-5xl"
          style={{ fontFamily: "'DM Serif Display', serif" }}
        >
          {t("title")}
        </h1>

        {/* Divider */}
        <div className="my-8 h-px bg-[var(--color-border)]" />

        <div className="space-y-6">
          {/* Main intro */}
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-8">
            <p className="text-base leading-7 text-[var(--color-muted)] sm:text-lg sm:leading-8">
              {t("content")}
            </p>
          </div>

          {/* AI note */}
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-8">
            <h2
              className="mb-3 text-xl font-semibold text-[var(--color-text)]"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              {t("ai_note_title")}
            </h2>
            <p className="leading-7 text-[var(--color-muted)]">
              {t("ai_note")}
            </p>
          </div>

          {/* Skills */}
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-8">
            <h2
              className="mb-5 text-xl font-semibold text-[var(--color-text)]"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              {locale === "zh" ? "技能" : "Skills"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[var(--color-border)] px-3 py-1.5 text-sm font-medium text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
