import Link from "next/link";
import { getDictionary, Locale, localePath, formatFeeRange } from "@/lib/i18n";
import { institutes, getProgramsByInstitute, InstituteSlug } from "@/data/programs";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ProgramCard from "@/components/ui/ProgramCard";
import HexImage from "@/components/ui/HexImage";

export default function InstituteDetail({
  locale,
  slug,
}: {
  locale: Locale;
  slug: InstituteSlug;
}) {
  const dict = getDictionary(locale);
  const p = (path: string) => localePath(locale, path);
  const info = institutes[slug];
  const programs = getProgramsByInstitute(slug);
  const fields = Array.from(new Set(programs.map((prog) => prog.field[locale])));
  const copy = slug === "sustainable-development" ? dict.institutes.sd : dict.institutes.hs;
  const gradient = slug === "sustainable-development" ? ["#1d3690", "#050b1f"] : ["#f2b705", "#101d4d"];
  const image = slug === "sustainable-development" ? "/images/image-03.jpg" : "/images/image-16.jpg";

  return (
    <>
      <section className="bg-hero-gradient px-4 py-20 text-center text-white sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-wide text-gold-400">{info.acronym}</p>
        <h1 className="mx-auto mt-2 max-w-3xl text-3xl font-extrabold sm:text-4xl">{copy.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-white/75">{copy.intro}</p>
        <div className="mt-8 flex justify-center">
          <HexImage
            label={fields.join(" · ")}
            gradientFrom={gradient[0]}
            gradientTo={gradient[1]}
            imageSrc={image}
            imageAlt={copy.title}
            priority
          />
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
          <div>
            <p className="text-white/50">{dict.institutes.compareFee}</p>
            <p className="font-bold text-gold-300">{formatFeeRange(info.feeMinFcfa, info.feeMaxFcfa, locale)}</p>
          </div>
          <div>
            <p className="text-white/50">{dict.institutes.compareDuration}</p>
            <p className="font-bold text-gold-300">{dict.institutes.durationValue}</p>
          </div>
        </div>
      </section>

      {fields.map((field, i) => (
        <section key={field} className={i % 2 === 0 ? "px-4 py-16 sm:px-6 lg:px-8" : "bg-navy-900/[0.03] px-4 py-16 sm:px-6 lg:px-8"}>
          <div className="mx-auto max-w-6xl">
            <AnimatedSection>
              <h2 className="text-2xl font-extrabold text-navy-900">{field}</h2>
            </AnimatedSection>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {programs
                .filter((prog) => prog.field[locale] === field)
                .map((prog) => (
                  <ProgramCard key={prog.id} program={prog} locale={locale} dict={dict} />
                ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-navy-950 px-4 py-14 text-center text-white sm:px-6 lg:px-8">
        <Link
          href={p("admission")}
          className="btn-cta inline-block rounded-full bg-gold-500 px-7 py-3 text-sm font-bold text-navy-950 hover:bg-gold-400"
        >
          {dict.home.admissionBannerCta}
        </Link>
      </section>
    </>
  );
}
