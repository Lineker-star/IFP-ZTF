import { CheckCircle2, GraduationCap, Plane } from "lucide-react";

export default function Timeline({
  step1,
  step2,
  step2Note,
  step3,
}: {
  step1: string;
  step2: string;
  step2Note: string;
  step3: string;
}) {
  const steps = [
    { icon: GraduationCap, title: step1 },
    { icon: Plane, title: step2, note: step2Note },
    { icon: CheckCircle2, title: step3 },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {steps.map((step, i) => (
        <div key={step.title} className="relative rounded-xl border border-navy-900/10 bg-white p-6">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-gold-400">
            <step.icon size={22} />
          </div>
          <p className="text-xs font-bold uppercase tracking-wide text-gold-500">
            {String(i + 1).padStart(2, "0")}
          </p>
          <p className="mt-1 font-semibold text-navy-900">{step.title}</p>
          {step.note && <p className="mt-2 text-xs text-navy-900/60">{step.note}</p>}
        </div>
      ))}
    </div>
  );
}
