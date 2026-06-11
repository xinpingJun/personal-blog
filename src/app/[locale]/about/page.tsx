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
      <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">
        {t("title")}
      </h1>
      <div className="rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-800 dark:bg-gray-900">
        <p className="text-lg leading-8 text-gray-700 dark:text-gray-300">
          {t("content")}
        </p>
      </div>
    </div>
  );
}
