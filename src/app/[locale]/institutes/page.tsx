import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, Locale, localePath, formatFeeRange } from "@/lib/i18n";
import { institutes, getFieldsByInstitute } from "@/data/programs";
import AnimatedSection from "@/components/ui/AnimatedSection";
import HexImage from "@/components/ui/HexImage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return { title: dict.institutes.title, description: dict.institutes.subtitle };
}

export default async function InstitutesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const p = (path: string) => localePath(locale, path);

  const cards = [
    {
      slug: "sustainable-development" as const,
      title: dict.institutes.sd.title,
      intro: dict.institutes.sd.intro,
      gradient: ["#1d3690", "#050b1f"],
      image: "/images/image-03.jpg",
    },
    {
      slug: "human-sciences" as const,
      title: dict.institutes.hs.title,
      intro: dict.institutes.hs.intro,
      gradient: ["#f2b705", "#101d4d"],
      image: "/images/image-16.jpg",
    },
  ];

  return (
    <>
      <section className="bg-hero-gradient px-4 py-20 text-center text-white sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold sm:text-4xl">{dict.institutes.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-white/75">{dict.institutes.subtitle}</p>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          {cards.map((card, i) => {
            const info = institutes[card.slug];
            const fields = getFieldsByInstitute(card.slug, locale);
            return (
              <AnimatedSection key={card.slug} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-navy-900/10 bg-white p-8 shadow-sm">
                  <div className="flex justify-center">
                    <HexImage
                      label={fields.join(" · ")}
                      gradientFrom={card.gradient[0]}
                      gradientTo={card.gradient[1]}
                      imageSrc={card.image}
                      imageAlt={card.title}
                    />
                  </div>
                  <p className="mt-6 text-center text-xs font-bold uppercase tracking-wide text-gold-500">
                    {info.acronym}
                  </p>
                  <h2 className="mt-1 text-center text-xl font-bold text-navy-900">
                    {card.title}
                  </h2>
                  <p className="mt-3 text-center text-sm text-navy-900/70">{card.intro}</p>

                  <dl className="mt-6 space-y-2 border-t border-navy-900/10 pt-5 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-navy-900/60">{dict.institutes.compareFee}</dt>
                      <dd className="font-semibold text-navy-900">
                        {formatFeeRange(info.feeMinFcfa, info.feeMaxFcfa, locale)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-navy-900/60">{dict.institutes.compareDuration}</dt>
                      <dd className="font-semibold text-navy-900">{dict.institutes.durationValue}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="shrink-0 text-navy-900/60">{dict.institutes.compareFields}</dt>
                      <dd className="text-right font-semibold text-navy-900">{fields.join(", ")}</dd>
                    </div>
                  </dl>

                  <Link
                    href={p(`institutes/${card.slug}`)}
                    className="btn-cta mt-6 rounded-full bg-navy-900 px-5 py-3 text-center text-sm font-bold text-white hover:bg-navy-700"
                  >
                    {dict.institutes.viewPrograms}
                  </Link>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </section>
    </>
  );
}
