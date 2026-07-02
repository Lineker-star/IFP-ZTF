"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { Dictionary, Locale, interpolate } from "@/lib/i18n";
import { programs, institutes, InstituteSlug } from "@/data/programs";
import ProgramCard from "@/components/ui/ProgramCard";

// Keyed on the English field label (stable across locales) since program
// field names differ by language but the underlying field set doesn't.
const FIELD_IMAGES: Record<string, string> = {
  Agronomy: "/images/image-02.jpg",
  "Applied Technology": "/images/image-08.jpg",
  Communication: "/images/image-05.jpg",
  Paramedical: "/images/image-16.jpg",
  "Human Sciences": "/images/image-15.jpg",
  "Applied Economic Sciences": "/images/image-19.jpg",
  "Law & Political Sciences": "/images/image-21.jpg",
};

const FEE_BANDS = [
  { id: "any", max: Infinity, min: 0 },
  { id: "0-150000", min: 0, max: 150000 },
  { id: "150000-250000", min: 150000, max: 250000 },
  { id: "250000-350000", min: 250000, max: 350000 },
  { id: "350000-plus", min: 350000, max: Infinity },
];

const feeBandLabels: Record<string, { fr: string; en: string }> = {
  any: { fr: "Toutes les fourchettes", en: "Any fee range" },
  "0-150000": { fr: "Jusqu'à 150 000 FCFA", en: "Up to 150,000 FCFA" },
  "150000-250000": { fr: "150 000 – 250 000 FCFA", en: "150,000 – 250,000 FCFA" },
  "250000-350000": { fr: "250 000 – 350 000 FCFA", en: "250,000 – 350,000 FCFA" },
  "350000-plus": { fr: "Plus de 350 000 FCFA", en: "Above 350,000 FCFA" },
};

export default function ProgramsCatalog({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [query, setQuery] = useState("");
  const [institute, setInstitute] = useState<InstituteSlug | "all">("all");
  const [field, setField] = useState<string>("all");
  const [requirement, setRequirement] = useState<string>("all");
  const [feeBand, setFeeBand] = useState<string>("any");

  const fields = useMemo(
    () => Array.from(new Set(programs.map((prog) => prog.field[locale]))),
    [locale]
  );
  const fieldSpotlights = useMemo(() => {
    const seen = new Map<string, { label: string; en: string }>();
    for (const prog of programs) {
      if (!seen.has(prog.field.en)) {
        seen.set(prog.field.en, { label: prog.field[locale], en: prog.field.en });
      }
    }
    return Array.from(seen.values());
  }, [locale]);
  const requirements = useMemo(
    () => Array.from(new Set(programs.map((prog) => prog.minRequirement[locale]))),
    [locale]
  );

  const filtered = useMemo(() => {
    const band = FEE_BANDS.find((b) => b.id === feeBand) ?? FEE_BANDS[0];
    const q = query.trim().toLowerCase();

    return programs.filter((prog) => {
      if (institute !== "all" && prog.institute !== institute) return false;
      if (field !== "all" && prog.field[locale] !== field) return false;
      if (requirement !== "all" && prog.minRequirement[locale] !== requirement) return false;
      if (prog.feeMaxFcfa < band.min || prog.feeMinFcfa > band.max) return false;
      if (q && !prog.name[locale].toLowerCase().includes(q)) return false;
      return true;
    });
  }, [institute, field, requirement, feeBand, query, locale]);

  const resetFilters = () => {
    setQuery("");
    setInstitute("all");
    setField("all");
    setRequirement("all");
    setFeeBand("any");
  };

  const selectClass =
    "w-full min-w-0 rounded-lg border border-navy-900/15 bg-white px-3 py-2 text-sm text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500";

  return (
    <div>
      <div className="mb-8 flex gap-4 overflow-x-auto pb-2">
        {fieldSpotlights.map((f) => {
          const active = field === f.label;
          return (
            <button
              key={f.en}
              type="button"
              onClick={() => setField(active ? "all" : f.label)}
              className={`group relative h-24 w-40 shrink-0 overflow-hidden rounded-xl text-left shadow-sm transition ${
                active ? "ring-2 ring-gold-500" : "ring-1 ring-navy-900/10 hover:ring-gold-400"
              }`}
            >
              <Image
                src={FIELD_IMAGES[f.en] ?? "/images/image-09.jpg"}
                alt={f.label}
                fill
                sizes="160px"
                className="object-cover transition group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
              <span className="absolute bottom-2 left-2 right-2 text-xs font-bold leading-tight text-white">
                {f.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy-900/40" size={18} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.programs.searchPlaceholder}
            className="w-full rounded-lg border border-navy-900/15 py-2.5 pl-10 pr-3 text-sm text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
            aria-label={dict.programs.searchPlaceholder}
          />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <select
            className={selectClass}
            value={institute}
            onChange={(e) => setInstitute(e.target.value as InstituteSlug | "all")}
            aria-label={dict.programs.filterInstitute}
          >
            <option value="all">{dict.programs.allInstitutes}</option>
            <option value="sustainable-development">{institutes["sustainable-development"].acronym}</option>
            <option value="human-sciences">{institutes["human-sciences"].acronym}</option>
          </select>

          <select
            className={selectClass}
            value={field}
            onChange={(e) => setField(e.target.value)}
            aria-label={dict.programs.filterField}
          >
            <option value="all">{dict.programs.allFields}</option>
            {fields.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>

          <select
            className={selectClass}
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            aria-label={dict.programs.filterRequirement}
          >
            <option value="all">{dict.programs.allRequirements}</option>
            {requirements.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <select
            className={selectClass}
            value={feeBand}
            onChange={(e) => setFeeBand(e.target.value)}
            aria-label={dict.programs.filterFee}
          >
            {FEE_BANDS.map((b) => (
              <option key={b.id} value={b.id}>
                {locale === "fr" ? feeBandLabels[b.id].fr : feeBandLabels[b.id].en}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-navy-900/60">
            {interpolate(dict.programs.resultsCount, { count: filtered.length })}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-semibold text-navy-900 underline-offset-2 hover:text-gold-500 hover:underline"
          >
            {dict.common.reset}
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 text-center text-navy-900/60">{dict.programs.noResults}</p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((prog) => (
            <ProgramCard key={prog.id} program={prog} locale={locale} dict={dict} />
          ))}
        </div>
      )}
    </div>
  );
}
