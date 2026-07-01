import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return { title: dict.legal.privacyTitle };
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-extrabold text-navy-900">{dict.legal.privacyTitle}</h1>
        <p className="mt-4 rounded-lg bg-gold-500/10 px-4 py-3 text-sm text-navy-900/80">
          {dict.legal.templateNotice}
        </p>
        <p className="mt-6 leading-relaxed text-navy-900/80">{dict.legal.privacyBody}</p>
      </div>
    </section>
  );
}
