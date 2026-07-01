import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Program } from "@/data/programs";
import { Dictionary, Locale, formatFeeRange, localePath } from "@/lib/i18n";

export default function ProgramCard({
  program,
  locale,
  dict,
}: {
  program: Program;
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-navy-900/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <p className="text-xs font-bold uppercase tracking-wide text-gold-500">
        {program.field[locale]}
      </p>
      <h3 className="mt-1 text-lg font-bold text-navy-900">{program.name[locale]}</h3>
      <dl className="mt-3 space-y-1.5 text-sm text-navy-900/70">
        <div className="flex justify-between gap-2">
          <dt>{dict.programs.minRequirement}</dt>
          <dd className="text-right font-medium text-navy-900">{program.minRequirement[locale]}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt>{dict.programs.fee}</dt>
          <dd className="text-right font-medium text-navy-900">
            {formatFeeRange(program.feeMinFcfa, program.feeMaxFcfa, locale)}
          </dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt>{dict.programs.duration}</dt>
          <dd className="text-right font-medium text-navy-900">{dict.programs.durationShort}</dd>
        </div>
      </dl>
      <Link
        href={`${localePath(locale, "register")}?program=${program.id}`}
        className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-700"
      >
        {dict.common.preRegister}
        <ArrowRight size={14} />
      </Link>
    </div>
  );
}
