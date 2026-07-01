# IFP-ZTF — Website

Bilingual (French/English) marketing and admissions website for the
Instituts de Formation Professionnelle Zacharias Tanee Fomum (IFP-ZTF),
built with Next.js (App Router), TypeScript, and Tailwind CSS. Exported as
a fully static site for Hostinger hosting — see `DEPLOY.md`.

## Stack

- Next.js 16 (App Router), static export (`output: "export"`)
- TypeScript, Tailwind CSS v4, Framer Motion, lucide-react
- No CMS, no database — content lives in typed data files under `src/data/`
  and translation dictionaries under `src/locales/`

## Local development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000/fr/` or `http://localhost:3000/en/`.

## Project structure

```
src/
  app/
    [locale]/          all pages, duplicated for fr/en via generateStaticParams
    sitemap.ts, robots.ts, manifest.ts
  components/
    layout/             Header, Footer, LanguageSwitcher
    ui/                 shared building blocks (cards, tables, accordion, etc.)
    pages/              larger page-specific client components (forms, catalog)
  data/
    programs.ts          <- single source of truth for every specialty
    site-config.ts        <- admissions year, phones, emails, campuses, sister sites
    blog.ts, gallery.ts
  locales/
    fr.json, en.json     <- every UI string, both languages
  lib/
    i18n.ts              locale helpers, currency/number formatting
    forms.ts             client-side form submission (Web3Forms + PHP fallback)
```

## Common maintenance tasks

### Add or edit a training program

Edit `src/data/programs.ts` only. Every page that lists programs (the
catalog, the two institute pages, the admission fee tables, and the
registration form's dropdowns) reads from this one file — nothing else
needs to change.

### Change the admissions year banner

Edit `siteConfig.admissionYear` in `src/data/site-config.ts`.

### Update phone numbers, emails, or campuses

Edit the `phones`, `emails`, and `campuses` arrays in
`src/data/site-config.ts`.

### Add a blog/news post

Add an entry to the `blogPosts` array in `src/data/blog.ts` (French and
English body copy, a unique `slug`, and a date). No CMS needed — it's
statically generated the same way as everything else.

### Edit any page text

All UI strings live in `src/locales/fr.json` and `src/locales/en.json`,
grouped by page. Keep both files' keys in sync — a missing key in one
locale will fall through to `undefined` in the UI.

### Rebuild for deployment

```bash
npm run build
```

Outputs the static site to `/out`. See `DEPLOY.md` for uploading it to
Hostinger.

## Forms

Contact, registration, and careers forms submit client-side to
[Web3Forms](https://web3forms.com) if `NEXT_PUBLIC_WEB3FORMS_KEY` is set
(see `DEPLOY.md`), otherwise they fall back to the PHP scripts in
`/public` (`contact.php`, `admission.php`, `careers.php`), which work on
any PHP-enabled Hostinger plan with no extra setup.

## Functional checklist

See the bottom of the project brief for the full list; verified items are
tracked in `VERIFICATION.md`.
