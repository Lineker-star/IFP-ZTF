import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { getDictionary, isLocale, Locale, interpolate } from "@/lib/i18n";
import { siteConfig } from "@/data/site-config";
import AnimatedSection from "@/components/ui/AnimatedSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return { title: dict.about.title, description: dict.about.missionBody };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  const sections = [
    { title: dict.about.missionTitle, body: dict.about.missionBody },
    {
      title: dict.about.accreditationTitle,
      body: interpolate(dict.about.accreditationBody, { ref: siteConfig.regulatoryRef }),
    },
    { title: dict.about.philosophyTitle, body: dict.about.philosophyBody },
    { title: dict.about.historyTitle, body: dict.about.historyBody },
  ];

  return (
    <>
      <section className="bg-hero-gradient px-4 py-20 text-center text-white sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold sm:text-4xl">{dict.about.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-white/75">{dict.about.subtitle}</p>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-10">
          {sections.map((s, i) => (
            <AnimatedSection key={s.title} delay={i * 0.05}>
              <h2 className="text-xl font-bold text-navy-900">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-navy-900/75">{s.body}</p>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <section className="bg-navy-950 px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-xl font-bold">{dict.about.campusesTitle}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {siteConfig.campuses.map((campus) => (
              <div key={campus.name} className="rounded-xl border border-white/10 bg-white/5 p-6 text-center">
                <MapPin className="mx-auto text-gold-400" size={24} />
                <p className="mt-3 font-bold">{campus.name}</p>
                <p className="text-sm text-white/60">{campus.city}, Cameroun</p>
                {campus.landmark && (
                  <p className="mt-1 text-xs text-white/50">
                    {locale === "fr" ? campus.landmark.fr : campus.landmark.en}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
