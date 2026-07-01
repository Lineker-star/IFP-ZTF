import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, Locale, localePath } from "@/lib/i18n";
import { blogPosts } from "@/data/blog";
import AnimatedSection from "@/components/ui/AnimatedSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return { title: dict.blog.title, description: dict.blog.subtitle };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const p = (path: string) => localePath(locale, path);

  const sorted = [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <>
      <section className="bg-hero-gradient px-4 py-20 text-center text-white sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold sm:text-4xl">{dict.blog.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-white/75">{dict.blog.subtitle}</p>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
          {sorted.map((post, i) => (
            <AnimatedSection key={post.slug} delay={i * 0.05}>
              <Link
                href={p(`blog/${post.slug}`)}
                className="block h-full rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-gold-500">
                  {dict.blog.publishedOn}{" "}
                  {new Date(post.date).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <h2 className="mt-2 text-lg font-bold text-navy-900">
                  {locale === "fr" ? post.titleFr : post.titleEn}
                </h2>
                <p className="mt-2 text-sm text-navy-900/70">
                  {locale === "fr" ? post.excerptFr : post.excerptEn}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-navy-900">
                  {dict.common.readMore} →
                </span>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </>
  );
}
