import Link from "next/link";
import { getDictionary, defaultLocale, localePath } from "@/lib/i18n";

// Locale can't be reliably read here (not-found renders outside the
// segment's own data flow in static export), so this shows the default
// locale. A dedicated bilingual public/404.html covers truly unmatched
// top-level paths on the static host — see DEPLOY.md.
export default function LocaleNotFound() {
  const dict = getDictionary(defaultLocale);

  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-bold uppercase tracking-wide text-gold-500">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-navy-900">{dict.notFound.title}</h1>
      <p className="mt-3 max-w-md text-navy-900/70">{dict.notFound.body}</p>
      <Link
        href={localePath(defaultLocale)}
        className="mt-6 rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white hover:bg-navy-700"
      >
        {dict.notFound.cta}
      </Link>
    </section>
  );
}
