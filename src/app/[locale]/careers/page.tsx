import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, Locale } from "@/lib/i18n";
import CareersForm from "@/components/pages/CareersForm";
import AnimatedSection from "@/components/ui/AnimatedSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return { title: dict.careers.title, description: dict.careers.subtitle };
}

export default async function CareersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <>
      <section className="bg-hero-gradient px-4 py-20 text-center text-white sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold sm:text-4xl">{dict.careers.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-white/75">{dict.careers.subtitle}</p>
      </section>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <AnimatedSection>
            <p className="mb-8 text-center text-navy-900/70">{dict.careers.intro}</p>
            <CareersForm locale={locale} dict={dict} />
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
