import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Dictionary, Locale, localePath } from "@/lib/i18n";
import { siteConfig } from "@/data/site-config";
import { FacebookIcon, InstagramIcon, TwitterIcon } from "@/components/ui/SocialIcons";

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const p = (path: string) => localePath(locale, path);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Image
            src="/images/logo.png"
            alt="IFP-ZTF"
            width={800}
            height={566}
            className="h-12 w-auto"
          />
          <p className="mt-3 text-sm leading-relaxed text-white/70">{dict.meta.siteName}</p>
          <div className="mt-4 flex gap-3">
            <a
              href={siteConfig.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="rounded-full border border-white/15 p-2 hover:border-gold-400 hover:text-gold-400"
            >
              <FacebookIcon size={16} />
            </a>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="rounded-full border border-white/15 p-2 hover:border-gold-400 hover:text-gold-400"
            >
              <InstagramIcon size={16} />
            </a>
            <a
              href={siteConfig.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X"
              className="rounded-full border border-white/15 p-2 hover:border-gold-400 hover:text-gold-400"
            >
              <TwitterIcon size={16} />
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            {dict.footer.quickLinksTitle}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href={p("about")} className="hover:text-gold-400">{dict.nav.about}</Link></li>
            <li><Link href={p("programs")} className="hover:text-gold-400">{dict.nav.programs}</Link></li>
            <li><Link href={p("admission")} className="hover:text-gold-400">{dict.nav.admission}</Link></li>
            <li><Link href={p("register")} className="hover:text-gold-400">{dict.nav.register}</Link></li>
            <li><Link href={p("gallery")} className="hover:text-gold-400">{dict.nav.gallery}</Link></li>
            <li><Link href={p("careers")} className="hover:text-gold-400">{dict.nav.careers}</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            {dict.footer.institutesTitle}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href={p("institutes/sustainable-development")} className="hover:text-gold-400">
                IFPDD-ZTF — {dict.nav.instituteSD}
              </Link>
            </li>
            <li>
              <Link href={p("institutes/human-sciences")} className="hover:text-gold-400">
                IFPSH-ZTF — {dict.nav.instituteHS}
              </Link>
            </li>
          </ul>

          <p className="mt-6 text-sm font-bold uppercase tracking-wide text-white">
            {dict.footer.networkTitle}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {siteConfig.sisterInstitutions.map((site) => (
              <li key={site.url}>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-400"
                  title={locale === "fr" ? site.descFr : site.descEn}
                >
                  {site.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            {dict.footer.contactTitle}
          </p>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold-400" />
              <span>
                {siteConfig.campuses.map((c) => c.name).join(" · ")}, Bertoua, Cameroun
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 shrink-0 text-gold-400" />
              <a href={`tel:${siteConfig.phones[0].replace(/\s/g, "")}`} className="hover:text-gold-400">
                {siteConfig.phones[0]}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 shrink-0 text-gold-400" />
              <a href={`mailto:${siteConfig.emails[0]}`} className="hover:text-gold-400 break-all">
                {siteConfig.emails[0]}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Image
              src="/images/Ministry.png"
              alt={locale === "fr" ? "Armoiries du Cameroun — MINEFOP" : "Coat of arms of Cameroon — MINEFOP"}
              width={200}
              height={240}
              className="h-9 w-auto shrink-0"
            />
            <p>
              © {year} IFP-ZTF — {dict.meta.siteName}. {dict.footer.rights}.
              <span className="block text-white/40">{siteConfig.regulatoryRef}</span>
            </p>
          </div>
          <div className="flex gap-4">
            <Link href={p("privacy-policy")} className="hover:text-gold-400">
              {dict.footer.privacy}
            </Link>
            <Link href={p("terms-and-conditions")} className="hover:text-gold-400">
              {dict.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
