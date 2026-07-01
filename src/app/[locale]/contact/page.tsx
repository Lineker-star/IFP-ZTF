import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail, MapPin } from "lucide-react";
import { getDictionary, isLocale, Locale } from "@/lib/i18n";
import { siteConfig } from "@/data/site-config";
import ContactForm from "@/components/pages/ContactForm";
import PhoneList from "@/components/ui/PhoneList";
import AnimatedSection from "@/components/ui/AnimatedSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return { title: dict.contact.title, description: dict.contact.subtitle };
}

export default async function ContactPage({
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
        <h1 className="text-3xl font-extrabold sm:text-4xl">{dict.contact.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-white/75">{dict.contact.subtitle}</p>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <AnimatedSection>
            <ContactForm locale={locale} dict={dict} />
          </AnimatedSection>

          <AnimatedSection delay={0.08} className="space-y-8">
            <div>
              <h2 className="mb-3 text-lg font-bold text-navy-900">{dict.contact.phonesTitle}</h2>
              <PhoneList dict={dict} />
            </div>

            <div>
              <h2 className="mb-3 text-lg font-bold text-navy-900">{dict.contact.emailsTitle}</h2>
              <ul className="space-y-2">
                {siteConfig.emails.map((email) => (
                  <li key={email}>
                    <a
                      href={`mailto:${email}`}
                      className="flex items-center gap-2 text-sm text-navy-900 hover:text-gold-600"
                    >
                      <Mail size={14} className="text-gold-500" />
                      {email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-3 text-lg font-bold text-navy-900">{dict.contact.campusesTitle}</h2>
              <ul className="space-y-2">
                {siteConfig.campuses.map((campus) => (
                  <li key={campus.name} className="flex items-start gap-2 text-sm text-navy-900">
                    <MapPin size={14} className="mt-0.5 shrink-0 text-gold-500" />
                    <span>
                      {campus.name}, Bertoua
                      {campus.landmark && (
                        <span className="block text-xs text-navy-900/60">
                          {locale === "fr" ? campus.landmark.fr : campus.landmark.en}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-lg font-bold text-navy-900">{dict.contact.mapTitle}</h2>
          <div className="overflow-hidden rounded-2xl border border-navy-900/10 shadow-sm">
            <iframe
              title="IFP-ZTF — Bertoua, Cameroun"
              src="https://www.google.com/maps?q=Bertoua,+Cameroon&output=embed"
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
