"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale, otherLocale } from "@/lib/i18n";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const target = otherLocale(locale);
  const rest = pathname.replace(/^\/(fr|en)/, "");
  const href = `/${target}${rest || "/"}`;

  return (
    <Link
      href={href}
      onClick={() => {
        try {
          localStorage.setItem("ifp-ztf-locale", target);
        } catch {
          // ignore (private mode / storage disabled)
        }
      }}
      className="flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-sm font-semibold text-white transition hover:border-gold-400 hover:text-gold-400"
      aria-label={target === "fr" ? "Passer en français" : "Switch to English"}
    >
      <span className={locale === "fr" ? "text-gold-400" : "opacity-60"}>FR</span>
      <span className="opacity-40">/</span>
      <span className={locale === "en" ? "text-gold-400" : "opacity-60"}>EN</span>
    </Link>
  );
}
