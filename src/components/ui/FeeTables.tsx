"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown } from "lucide-react";
import { Program } from "@/data/programs";
import { Dictionary, Locale, formatFeeRange } from "@/lib/i18n";
import AnimatedSection from "@/components/ui/AnimatedSection";

type SortKey = "name" | "fee";

function FieldTable({
  field,
  items,
  locale,
  dict,
}: {
  field: string;
  items: Program[];
  locale: Locale;
  dict: Dictionary;
}) {
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [asc, setAsc] = useState(true);

  const sorted = useMemo(() => {
    const copy = [...items];
    copy.sort((a, b) => {
      const cmp =
        sortKey === "name"
          ? a.name[locale].localeCompare(b.name[locale])
          : a.feeMinFcfa - b.feeMinFcfa;
      return asc ? cmp : -cmp;
    });
    return copy;
  }, [items, sortKey, asc, locale]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setAsc(!asc);
    else {
      setSortKey(key);
      setAsc(true);
    }
  };

  return (
    <AnimatedSection className="mb-10">
      <h3 className="mb-3 text-lg font-bold text-navy-900">{field}</h3>

      {/* Table for sm+ screens */}
      <div className="hidden overflow-hidden rounded-xl border border-navy-900/10 sm:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy-900 text-white">
            <tr>
              <th className="px-4 py-3 font-semibold">
                <button
                  type="button"
                  onClick={() => toggleSort("name")}
                  className="flex items-center gap-1"
                >
                  {dict.admission.specialty} <ArrowUpDown size={12} />
                </button>
              </th>
              <th className="px-4 py-3 font-semibold">{dict.programs.minRequirement}</th>
              <th className="px-4 py-3 font-semibold">
                <button
                  type="button"
                  onClick={() => toggleSort("fee")}
                  className="flex items-center gap-1"
                >
                  {dict.programs.fee} <ArrowUpDown size={12} />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((p, i) => (
              <tr key={p.id} className={i % 2 === 0 ? "bg-white" : "bg-navy-900/[0.03]"}>
                <td className="px-4 py-3 font-medium text-navy-900">{p.name[locale]}</td>
                <td className="px-4 py-3 text-navy-900/70">{p.minRequirement[locale]}</td>
                <td className="px-4 py-3 text-navy-900/70">
                  {formatFeeRange(p.feeMinFcfa, p.feeMaxFcfa, locale)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Stacked cards below sm */}
      <div className="space-y-3 sm:hidden">
        {sorted.map((p) => (
          <div key={p.id} className="rounded-lg border border-navy-900/10 bg-white p-4">
            <p className="font-semibold text-navy-900">{p.name[locale]}</p>
            <div className="mt-2 flex justify-between text-xs text-navy-900/70">
              <span>{dict.programs.minRequirement}</span>
              <span className="font-medium text-navy-900">{p.minRequirement[locale]}</span>
            </div>
            <div className="mt-1 flex justify-between text-xs text-navy-900/70">
              <span>{dict.programs.fee}</span>
              <span className="font-medium text-navy-900">
                {formatFeeRange(p.feeMinFcfa, p.feeMaxFcfa, locale)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}

export default function FeeTables({
  programs,
  locale,
  dict,
}: {
  programs: Program[];
  locale: Locale;
  dict: Dictionary;
}) {
  const fields = Array.from(new Set(programs.map((p) => p.field[locale])));

  return (
    <div>
      {fields.map((field) => (
        <FieldTable
          key={field}
          field={field}
          items={programs.filter((p) => p.field[locale] === field)}
          locale={locale}
          dict={dict}
        />
      ))}
    </div>
  );
}
