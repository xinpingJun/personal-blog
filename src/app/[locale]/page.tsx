import { getTranslations } from "next-intl/server";
import Hero from "@/components/Hero";
import BlogList from "@/components/BlogList";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <Hero />
      <BlogList locale={locale} showViewAll />
    </>
  );
}
