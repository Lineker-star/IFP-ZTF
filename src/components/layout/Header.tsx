"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { Dictionary, Locale, localePath } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [instituteOpen, setInstituteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setInstituteOpen(false);
  };

  useEffect(() => {
    try {
      localStorage.setItem("ifp-ztf-locale", locale);
    } catch {
      // ignore (private mode / storage disabled)
    }
  }, [locale]);

  const p = (path: string) => localePath(locale, path);

  const navLinks: { href: string; label: string }[] = [
    { href: p(""), label: dict.nav.home },
    { href: p("about"), label: dict.nav.about },
    { href: p("programs"), label: dict.nav.programs },
    { href: p("admission"), label: dict.nav.admission },
    { href: p("gallery"), label: dict.nav.gallery },
    { href: p("blog"), label: dict.nav.blog },
    { href: p("contact"), label: dict.nav.contact },
    { href: p("careers"), label: dict.nav.careers },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-navy-950/97 shadow-lg shadow-black/30 backdrop-blur-md"
          : "border-white/5 bg-navy-950/90 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href={p("")} onClick={closeMenus} className="flex items-center gap-2 shrink-0">
          <Image
            src="/images/logo.png"
            alt="IFP-ZTF"
            width={800}
            height={566}
            className="h-10 w-auto"
            priority
          />
          <span className="hidden text-sm font-bold leading-tight text-white sm:block">
            IFP-ZTF
            <span className="block text-[11px] font-normal text-white/60">
              {dict.nav.instituteSD} · {dict.nav.instituteHS}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
          {navLinks.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-2.5 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-gold-400"
            >
              {link.label}
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setInstituteOpen(true)}
            onMouseLeave={() => setInstituteOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-gold-400"
              aria-expanded={instituteOpen}
              aria-haspopup="true"
              onClick={() => setInstituteOpen((v) => !v)}
            >
              {dict.nav.institutes}
              <ChevronDown size={14} />
            </button>
            {instituteOpen && (
              <div className="absolute left-0 top-full w-64 rounded-lg border border-white/10 bg-navy-900 p-2 shadow-xl">
                <Link
                  href={p("institutes/sustainable-development")}
                  onClick={closeMenus}
                  className="block rounded-md px-3 py-2 text-sm text-white/90 hover:bg-white/10 hover:text-gold-400"
                >
                  {dict.nav.instituteSD}
                </Link>
                <Link
                  href={p("institutes/human-sciences")}
                  onClick={closeMenus}
                  className="block rounded-md px-3 py-2 text-sm text-white/90 hover:bg-white/10 hover:text-gold-400"
                >
                  {dict.nav.instituteHS}
                </Link>
                <Link
                  href={p("institutes")}
                  onClick={closeMenus}
                  className="block rounded-md px-3 py-2 text-sm text-gold-400/90 hover:bg-white/10"
                >
                  {dict.institutes.title} →
                </Link>
              </div>
            )}
          </div>

          {navLinks.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-2.5 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-gold-400"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} />
          <Link
            href={p("register")}
            className="btn-cta hidden rounded-full bg-gold-500 px-4 py-2 text-sm font-bold text-navy-950 shadow-md hover:bg-gold-400 sm:block"
          >
            {dict.nav.registerCta}
          </Link>
          <button
            type="button"
            className="rounded-md p-2 text-white xl:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-white/10 bg-navy-950 px-4 pb-6 pt-2 xl:hidden"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenus}
              className="block rounded-md px-3 py-3 text-base font-medium text-white/90 hover:bg-white/10"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-1 border-t border-white/10 pt-2">
            <p className="px-3 py-1 text-xs uppercase tracking-wide text-white/40">
              {dict.nav.institutes}
            </p>
            <Link
              href={p("institutes/sustainable-development")}
              onClick={closeMenus}
              className="block rounded-md px-3 py-3 text-base text-white/90 hover:bg-white/10"
            >
              {dict.nav.instituteSD}
            </Link>
            <Link
              href={p("institutes/human-sciences")}
              onClick={closeMenus}
              className="block rounded-md px-3 py-3 text-base text-white/90 hover:bg-white/10"
            >
              {dict.nav.instituteHS}
            </Link>
          </div>
          <Link
            href={p("register")}
            onClick={closeMenus}
            className="mt-4 block rounded-full bg-gold-500 px-4 py-3 text-center text-base font-bold text-navy-950"
          >
            {dict.nav.registerCta}
          </Link>
        </nav>
      )}
    </header>
  );
}
