import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800">
      <div className="mx-auto max-w-4xl px-6 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>{t("credit")}</p>
        <p className="mt-1">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
