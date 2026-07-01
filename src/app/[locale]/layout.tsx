import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { getDictionary, isLocale, Locale, locales } from "@/lib/i18n";
import { siteConfig } from "@/data/site-config";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { notFound } from "next/navigation";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const base = `https://${siteConfig.domain}`;

  return {
    metadataBase: new URL(base),
    title: {
      default: dict.meta.defaultTitle,
      template: `%s | ${dict.meta.shortName}`,
    },
    description: dict.meta.defaultDescription,
    alternates: {
      canonical: `${base}/${locale}/`,
      languages: {
        fr: `${base}/fr/`,
        en: `${base}/en/`,
      },
    },
    openGraph: {
      title: dict.meta.defaultTitle,
      description: dict.meta.defaultDescription,
      url: `${base}/${locale}/`,
      siteName: dict.meta.shortName,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.defaultTitle,
      description: dict.meta.defaultDescription,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: dict.meta.siteName,
    alternateName: "IFP-ZTF",
    url: `https://${siteConfig.domain}/${locale}/`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bertoua",
      addressCountry: "CM",
    },
    telephone: siteConfig.phones[0],
    email: siteConfig.emails[0],
    sameAs: Object.values(siteConfig.socials),
  };

  return (
    <html lang={locale}>
      <body className="flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-gold-500 focus:px-4 focus:py-2 focus:text-navy-950"
        >
          {locale === "fr" ? "Aller au contenu principal" : "Skip to main content"}
        </a>
        <Header locale={locale} dict={dict} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
        <a
          href={`https://wa.me/${siteConfig.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
        >
          <MessageCircle size={26} />
        </a>
      </body>
    </html>
  );
}
