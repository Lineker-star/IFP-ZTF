import Image from "next/image";
import Link from "next/link";
import {
  Award,
  GraduationCap,
  Laptop,
  MapPinned,
  Plane,
  ShieldCheck,
} from "lucide-react";
import { getDictionary, isLocale, Locale, localePath, interpolate } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { siteConfig } from "@/data/site-config";
import AnimatedSection from "@/components/ui/AnimatedSection";
import StatCounter from "@/components/ui/StatCounter";
import HexImage from "@/components/ui/HexImage";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const p = (path: string) => localePath(locale, path);

  const whyItems = [
    { icon: ShieldCheck, title: dict.home.why1Title, desc: dict.home.why1Desc },
    { icon: GraduationCap, title: dict.home.why2Title, desc: dict.home.why2Desc },
    { icon: Award, title: dict.home.why3Title, desc: dict.home.why3Desc },
    { icon: Plane, title: dict.home.why4Title, desc: dict.home.why4Desc },
    { icon: Laptop, title: dict.home.why5Title, desc: dict.home.why5Desc },
    { icon: MapPinned, title: dict.home.why6Title, desc: dict.home.why6Desc },
  ];

  return (
    <>
      {/* HERO */}
      <section className="bg-navy-950 relative overflow-hidden px-4 py-24 text-white sm:px-6 sm:py-32 lg:px-8">
        <Image
          src="/images/image-20.jpg"
          alt={
            locale === "fr"
              ? "Cérémonie de remise des diplômes IU-ZTF à Bertoua"
              : "IU-ZTF graduation ceremony in Bertoua"
          }
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-85"
        />
        <div className="bg-hero-image-overlay absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <AnimatedSection>
            <p className="glass-card mb-4 inline-block rounded-full border-gold-400/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-gold-300">
              {interpolate(dict.home.admissionBannerTitle, { year: siteConfig.admissionYear })}
            </p>
            <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
              {dict.meta.siteName}
            </h1>
            <p className="text-gradient-gold mt-4 text-xl font-bold sm:text-2xl">
              {dict.home.heroTagline}
            </p>
            <p className="mx-auto mt-5 max-w-2xl text-base text-white/75 sm:text-lg">
              {dict.home.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href={p("register")}
                className="btn-cta rounded-full bg-gold-500 px-7 py-3 text-sm font-bold text-navy-950 shadow-lg hover:bg-gold-400"
              >
                {dict.home.heroCtaPrimary}
              </Link>
              <Link
                href={p("programs")}
                className="btn-cta rounded-full border border-white/30 px-7 py-3 text-sm font-bold text-white hover:border-gold-400 hover:text-gold-400"
              >
                {dict.home.heroCtaSecondary}
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-navy-900 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 sm:grid-cols-4">
          {siteConfig.stats.map((stat) => (
            <StatCounter
              key={stat.labelEn}
              value={stat.value}
              suffix={stat.suffix}
              label={locale === "fr" ? stat.labelFr : stat.labelEn}
            />
          ))}
        </div>
      </section>

      {/* INSTITUTES */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection className="text-center">
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
              {dict.home.institutesTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-navy-900/70">
              {dict.home.institutesSubtitle}
            </p>
          </AnimatedSection>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <AnimatedSection>
              <Link
                href={p("institutes/sustainable-development")}
                className="group flex h-full flex-col items-center rounded-2xl border border-navy-900/10 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <HexImage
                  label="Agronomie · Tech · Communication"
                  gradientFrom="#1d3690"
                  gradientTo="#050b1f"
                  imageSrc="/images/image-03.jpg"
                  imageAlt={
                    locale === "fr"
                      ? "Énergies renouvelables — développement durable"
                      : "Renewable energy — sustainable development"
                  }
                />
                <p className="mt-6 text-xs font-bold uppercase tracking-wide text-gold-500">
                  IFPDD-ZTF
                </p>
                <h3 className="mt-1 text-xl font-bold text-navy-900">
                  {dict.institutes.sd.title}
                </h3>
                <p className="mt-3 text-sm text-navy-900/70">{dict.home.sdCardDesc}</p>
                <span className="mt-5 text-sm font-semibold text-navy-900 group-hover:text-gold-500">
                  {dict.institutes.viewPrograms} →
                </span>
              </Link>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <Link
                href={p("institutes/human-sciences")}
                className="group flex h-full flex-col items-center rounded-2xl border border-navy-900/10 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <HexImage
                  label="Para-médical · Sc. Humaines · Économie"
                  gradientFrom="#f2b705"
                  gradientTo="#101d4d"
                  imageSrc="/images/image-16.jpg"
                  imageAlt={
                    locale === "fr"
                      ? "Équipe paramédicale en discussion"
                      : "Paramedical team in discussion"
                  }
                />
                <p className="mt-6 text-xs font-bold uppercase tracking-wide text-gold-500">
                  IFPSH-ZTF
                </p>
                <h3 className="mt-1 text-xl font-bold text-navy-900">
                  {dict.institutes.hs.title}
                </h3>
                <p className="mt-3 text-sm text-navy-900/70">{dict.home.hsCardDesc}</p>
                <span className="mt-5 text-sm font-semibold text-navy-900 group-hover:text-gold-500">
                  {dict.institutes.viewPrograms} →
                </span>
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection className="text-center">
            <h2 className="text-2xl font-extrabold sm:text-3xl">{dict.home.whyTitle}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-white/70">{dict.home.whySubtitle}</p>
          </AnimatedSection>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.05} className="min-w-0">
                <div className="glass-card h-full min-w-0 rounded-xl p-6 transition hover:-translate-y-1 hover:border-gold-400/30">
                  <item.icon className="text-gold-400" size={28} />
                  <h3 className="mt-4 font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/70">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY TEASER */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <AnimatedSection>
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
              {dict.home.galleryTeaserTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-navy-900/70">
              {dict.home.galleryTeaserSubtitle}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {["/images/image-09.jpg", "/images/image-11.jpg", "/images/image-18.jpg", "/images/image-15.jpg"].map(
                (src) => (
                  <div key={src} className="relative aspect-square overflow-hidden rounded-xl">
                    <Image src={src} alt="" fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover" />
                  </div>
                )
              )}
            </div>
            <Link
              href={p("gallery")}
              className="mt-8 inline-block rounded-full border border-navy-900/20 px-6 py-3 text-sm font-bold text-navy-900 hover:border-gold-500 hover:text-gold-500"
            >
              {dict.common.viewAll}
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ADMISSION BANNER */}
      <section className="bg-gold-500 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-xl font-extrabold text-navy-950 sm:text-2xl">
              {interpolate(dict.home.admissionBannerTitle, { year: siteConfig.admissionYear })}
            </h2>
            <p className="mt-1 text-navy-950/80">{dict.home.admissionBannerDesc}</p>
          </div>
          <Link
            href={p("admission")}
            className="btn-cta shrink-0 rounded-full bg-navy-950 px-6 py-3 text-sm font-bold text-white hover:bg-navy-800"
          >
            {dict.home.admissionBannerCta}
          </Link>
        </div>
      </section>

      {/* CONTACT TEASER */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <AnimatedSection>
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
              {dict.home.contactTeaserTitle}
            </h2>
            <p className="mt-3 text-navy-900/70">{dict.home.contactTeaserDesc}</p>
            <Link
              href={p("contact")}
              className="btn-cta mt-6 inline-block rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white hover:bg-navy-700"
            >
              {dict.nav.contact}
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
