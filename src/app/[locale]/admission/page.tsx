import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getDictionary, isLocale, Locale, interpolate, formatFcfa } from "@/lib/i18n";
import { siteConfig } from "@/data/site-config";
import { getProgramsByInstitute, institutes } from "@/data/programs";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Accordion from "@/components/ui/Accordion";
import Timeline from "@/components/ui/Timeline";
import FeeTables from "@/components/ui/FeeTables";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return { title: dict.admission.title, description: dict.admission.subtitle };
}

export default async function AdmissionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  const accordionItems = [
    {
      id: "general",
      title: dict.admission.generalTitle,
      content: <p>{dict.admission.generalBody}</p>,
    },
    {
      id: "documents",
      title: dict.admission.documentsTitle,
      content: (
        <ul className="space-y-2">
          {dict.admission.documents.map((doc) => (
            <li key={doc} className="flex items-start gap-2">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-gold-500" />
              <span>{doc}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "foreign",
      title: dict.admission.foreignTitle,
      content: (
        <>
          <p className="mb-2">{dict.admission.foreignIntro}</p>
          <ul className="space-y-2">
            {dict.admission.foreignDocuments.map((doc) => (
              <li key={doc} className="flex items-start gap-2">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-gold-500" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: "feeCover",
      title: interpolate(dict.admission.feeCoverTitle, {}),
      content: (
        <ul className="grid grid-cols-2 gap-2">
          {dict.admission.feeCoverItems.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 size={16} className="shrink-0 text-gold-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <>
      <section className="bg-hero-gradient px-4 py-20 text-center text-white sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold sm:text-4xl">{dict.admission.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-white/75">{dict.admission.subtitle}</p>
        <p className="mt-5 text-sm text-gold-300">
          {formatFcfa(siteConfig.preRegistrationFeeFcfa, locale)}{" "}
          {locale === "fr" ? "de frais de pré-inscription" : "pre-registration fee"}
        </p>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <AnimatedSection>
            <Accordion items={accordionItems} />
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-navy-900/[0.03] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <AnimatedSection className="text-center">
            <h2 className="text-2xl font-extrabold text-navy-900">{dict.admission.timelineTitle}</h2>
          </AnimatedSection>
          <div className="mt-10">
            <Timeline
              step1={dict.admission.timelineStep1}
              step2={dict.admission.timelineStep2}
              step2Note={dict.admission.timelineStep2Note}
              step3={dict.admission.timelineStep3}
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection>
            <h2 className="text-2xl font-extrabold text-navy-900">{dict.admission.feeTablesTitle}</h2>
            <p className="mt-2 text-navy-900/70">{dict.admission.feeTablesSubtitle}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-navy-900">
              <span className="rounded-full bg-navy-900/5 px-3 py-1">{dict.admission.sdRange}</span>
              <span className="rounded-full bg-navy-900/5 px-3 py-1">{dict.admission.hsRange}</span>
            </div>
          </AnimatedSection>

          <div className="mt-10">
            <h3 className="mb-4 text-lg font-extrabold text-gold-500">
              {institutes["sustainable-development"].acronym}
            </h3>
            <FeeTables programs={getProgramsByInstitute("sustainable-development")} locale={locale} dict={dict} />
          </div>

          <div className="mt-6">
            <h3 className="mb-4 text-lg font-extrabold text-gold-500">
              {institutes["human-sciences"].acronym}
            </h3>
            <FeeTables programs={getProgramsByInstitute("human-sciences")} locale={locale} dict={dict} />
          </div>

          <p className="mt-4 text-sm italic text-navy-900/60">{dict.admission.feeNote}</p>
        </div>
      </section>
    </>
  );
}
