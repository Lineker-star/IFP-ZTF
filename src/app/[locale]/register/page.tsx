import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, Locale } from "@/lib/i18n";
import RegisterForm from "@/components/pages/RegisterForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return { title: dict.register.title, description: dict.register.subtitle };
}

export default async function RegisterPage({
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
        <h1 className="text-3xl font-extrabold sm:text-4xl">{dict.register.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-white/75">{dict.register.subtitle}</p>
      </section>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <Suspense fallback={<p className="text-center text-navy-900/60">{dict.common.loading}</p>}>
          <RegisterForm locale={locale} dict={dict} />
        </Suspense>
      </section>
    </>
  );
}
