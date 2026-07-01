import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getDictionary, isLocale, Locale, locales, localePath } from "@/lib/i18n";
import { blogPosts } from "@/data/blog";

export function generateStaticParams() {
  return locales.flatMap((locale) => blogPosts.map((post) => ({ locale, slug: post.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: locale === "fr" ? post.titleFr : post.titleEn,
    description: locale === "fr" ? post.excerptFr : post.excerptEn,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const body = locale === "fr" ? post.bodyFr : post.bodyEn;

  return (
    <article className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <Link
          href={localePath(locale, "blog")}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600"
        >
          <ArrowLeft size={16} /> {dict.blog.backToBlog}
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-gold-500">
          {dict.blog.publishedOn}{" "}
          {new Date(post.date).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-navy-900 sm:text-3xl">
          {locale === "fr" ? post.titleFr : post.titleEn}
        </h1>
        <div className="mt-6 space-y-4 text-navy-900/80">
          {body.map((paragraph, i) => (
            <p key={i} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
