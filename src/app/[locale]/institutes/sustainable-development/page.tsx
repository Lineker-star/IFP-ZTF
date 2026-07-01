import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, Locale } from "@/lib/i18n";
import InstituteDetail from "@/components/pages/InstituteDetail";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return { title: dict.institutes.sd.title, description: dict.institutes.sd.intro };
}

export default async function SustainableDevelopmentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  return <InstituteDetail locale={locale} slug="sustainable-development" />;
}
