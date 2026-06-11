import { getTranslations } from "next-intl/server";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <div className="px-6 pt-28 pb-16">
      <div className="mx-auto max-w-2xl">
        <h1
          className="mb-8 text-4xl font-extrabold sm:text-5xl"
          style={{ fontFamily: "'Sriracha', cursive" }}
        >
          {t("title")}
        </h1>

        <div className="space-y-6">
          <div
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 leading-relaxed"
            style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
          >
            <p className="text-lg leading-8 text-[var(--color-muted)]">
              {t("content")}
            </p>
          </div>

          {/* Skills section */}
          <div
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8"
            style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
          >
            <h2 className="mb-4 text-xl font-bold">
              {locale === "zh" ? "技能" : "Skills"}
            </h2>
            <div className="flex flex-wrap gap-3">
              {["React", "Next.js", "TypeScript", "JavaScript", "CSS", "Tailwind", "Node.js", "Python"].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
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
