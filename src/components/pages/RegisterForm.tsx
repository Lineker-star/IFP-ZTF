"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, PartyPopper, TriangleAlert } from "lucide-react";
import { Dictionary, Locale, interpolate } from "@/lib/i18n";
import { programs, institutes, InstituteSlug } from "@/data/programs";
import { submitForm } from "@/lib/forms";

type Status = "idle" | "sending" | "success" | "error";

export default function RegisterForm({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("program") ?? "";
  const preProgram = programs.find((p) => p.id === preselected);

  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<Status>("idle");
  const [institute, setInstitute] = useState<InstituteSlug | "">(preProgram?.institute ?? "");
  const [field, setField] = useState(preProgram?.field[locale] ?? "");
  const [programId, setProgramId] = useState(preProgram?.id ?? "");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    phone: "",
    email: "",
    region: "",
    highestDiploma: "",
    botcheck: "",
  });
  const [consent, setConsent] = useState(false);
  const [ackDocuments, setAckDocuments] = useState(false);

  const fieldsForInstitute = useMemo(
    () =>
      institute
        ? Array.from(new Set(programs.filter((p) => p.institute === institute).map((p) => p.field[locale])))
        : [],
    [institute, locale]
  );

  const specialtiesForField = useMemo(
    () =>
      institute && field
        ? programs.filter((p) => p.institute === institute && p.field[locale] === field)
        : [],
    [institute, field, locale]
  );

  const selectedProgram = programs.find((p) => p.id === programId);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const inputClass =
    "w-full rounded-lg border border-navy-900/15 px-3 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500";
  const labelClass = "mb-1.5 block text-sm font-semibold text-navy-900";

  const canGoStep2 =
    form.firstName && form.lastName && form.dob && form.gender && form.phone && form.highestDiploma;
  const canGoStep3 = institute && field && programId;
  const canGoStep4 = ackDocuments;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.botcheck) return; // honeypot
    setStatus("sending");
    const result = await submitForm("/admission.php", "New Pre-Registration — IFP-ZTF", {
      firstName: form.firstName,
      lastName: form.lastName,
      dob: form.dob,
      gender: form.gender,
      phone: form.phone,
      email: form.email,
      region: form.region,
      highestDiploma: form.highestDiploma,
      institute: institute ? institutes[institute].acronym : "",
      field,
      program: selectedProgram?.name[locale] ?? "",
    });
    setStatus(result.ok ? "success" : "error");
  };

  if (status === "success") {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-navy-900/10 bg-white p-8 text-center shadow-sm">
        <PartyPopper className="mx-auto text-gold-500" size={40} />
        <h2 className="mt-4 text-xl font-bold text-navy-900">{dict.register.successTitle}</h2>
        <p className="mt-3 text-navy-900/70">
          {interpolate(dict.register.successBody, {
            name: `${form.firstName} ${form.lastName}`,
            program: selectedProgram?.name[locale] ?? "",
          })}
        </p>
        <p className="mt-3 text-sm text-navy-900/60">{dict.register.successNextSteps}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <p className="text-center text-sm font-semibold text-navy-900/60">
          {interpolate(dict.register.step, { current: step, total: 4 })}
        </p>
        <div className="mt-3 flex gap-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full ${s <= step ? "bg-gold-500" : "bg-navy-900/10"}`}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm sm:p-8">
        <input
          type="text"
          name="botcheck"
          value={form.botcheck}
          onChange={update("botcheck")}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        {step === 1 && (
          <fieldset>
            <legend className="mb-5 text-lg font-bold text-navy-900">{dict.register.step1Title}</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>{dict.register.firstName}</label>
                <input required className={inputClass} value={form.firstName} onChange={update("firstName")} />
              </div>
              <div>
                <label className={labelClass}>{dict.register.lastName}</label>
                <input required className={inputClass} value={form.lastName} onChange={update("lastName")} />
              </div>
              <div>
                <label className={labelClass}>{dict.register.dob}</label>
                <input required type="date" className={inputClass} value={form.dob} onChange={update("dob")} />
              </div>
              <div>
                <label className={labelClass}>{dict.register.gender}</label>
                <select
                  required
                  className={inputClass}
                  value={form.gender}
                  onChange={(e) => setForm((f) => ({ ...f, gender: e.target.value }))}
                >
                  <option value="" disabled>
                    —
                  </option>
                  <option value="male">{dict.register.genderMale}</option>
                  <option value="female">{dict.register.genderFemale}</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>{dict.register.phone}</label>
                <input
                  required
                  type="tel"
                  pattern="^[0-9+\s]{8,}$"
                  className={inputClass}
                  value={form.phone}
                  onChange={update("phone")}
                />
              </div>
              <div>
                <label className={labelClass}>{dict.register.emailLabel}</label>
                <input type="email" className={inputClass} value={form.email} onChange={update("email")} />
              </div>
              <div>
                <label className={labelClass}>{dict.register.region}</label>
                <input className={inputClass} value={form.region} onChange={update("region")} />
              </div>
              <div>
                <label className={labelClass}>{dict.register.highestDiploma}</label>
                <input
                  required
                  className={inputClass}
                  value={form.highestDiploma}
                  onChange={update("highestDiploma")}
                />
              </div>
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend className="mb-5 text-lg font-bold text-navy-900">{dict.register.step2Title}</legend>
            <div className="grid gap-4">
              <div>
                <label className={labelClass}>{dict.register.chooseInstitute}</label>
                <select
                  required
                  className={inputClass}
                  value={institute}
                  onChange={(e) => {
                    setInstitute(e.target.value as InstituteSlug);
                    setField("");
                    setProgramId("");
                  }}
                >
                  <option value="" disabled>
                    —
                  </option>
                  <option value="sustainable-development">{institutes["sustainable-development"].acronym}</option>
                  <option value="human-sciences">{institutes["human-sciences"].acronym}</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>{dict.register.chooseField}</label>
                <select
                  required
                  disabled={!institute}
                  className={inputClass}
                  value={field}
                  onChange={(e) => {
                    setField(e.target.value);
                    setProgramId("");
                  }}
                >
                  <option value="" disabled>
                    —
                  </option>
                  {fieldsForInstitute.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>{dict.register.chooseSpecialty}</label>
                <select
                  required
                  disabled={!field}
                  className={inputClass}
                  value={programId}
                  onChange={(e) => setProgramId(e.target.value)}
                >
                  <option value="" disabled>
                    —
                  </option>
                  {specialtiesForField.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name[locale]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend className="mb-5 text-lg font-bold text-navy-900">{dict.register.step3Title}</legend>
            <p className="mb-3 text-sm font-semibold text-navy-900">{dict.register.documentsChecklistTitle}</p>
            <ul className="mb-5 space-y-2 text-sm text-navy-900/75">
              {dict.admission.documents.map((doc) => (
                <li key={doc} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-gold-500" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <label className="flex items-start gap-2 text-sm text-navy-900">
              <input
                type="checkbox"
                required
                checked={ackDocuments}
                onChange={(e) => setAckDocuments(e.target.checked)}
                className="mt-1"
              />
              <span>{dict.register.documentsIntro}</span>
            </label>
          </fieldset>
        )}

        {step === 4 && (
          <fieldset>
            <legend className="mb-5 text-lg font-bold text-navy-900">{dict.register.step4Title}</legend>
            <dl className="space-y-2 rounded-lg bg-navy-900/[0.03] p-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-navy-900/60">{dict.register.firstName} / {dict.register.lastName}</dt>
                <dd className="font-medium text-navy-900">{form.firstName} {form.lastName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-navy-900/60">{dict.register.phone}</dt>
                <dd className="font-medium text-navy-900">{form.phone}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-navy-900/60">{dict.register.chooseInstitute}</dt>
                <dd className="font-medium text-navy-900">{institute && institutes[institute].acronym}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-navy-900/60">{dict.register.chooseSpecialty}</dt>
                <dd className="font-medium text-navy-900">{selectedProgram?.name[locale]}</dd>
              </div>
            </dl>
            <label className="mt-5 flex items-start gap-2 text-sm text-navy-900">
              <input
                type="checkbox"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1"
              />
              <span>{dict.register.consentLabel}</span>
            </label>
            {status === "error" && (
              <p className="mt-4 flex items-center gap-2 text-sm text-red-600">
                <TriangleAlert size={16} /> {dict.register.errorBody}
              </p>
            )}
          </fieldset>
        )}

        <div className="mt-8 flex justify-between">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold ${
              step === 1 ? "invisible" : "border border-navy-900/20 text-navy-900 hover:border-gold-500"
            }`}
          >
            {dict.common.previous}
          </button>

          {step < 4 ? (
            <button
              type="button"
              disabled={(step === 1 && !canGoStep2) || (step === 2 && !canGoStep3) || (step === 3 && !canGoStep4)}
              onClick={() => setStep((s) => Math.min(4, s + 1))}
              className="btn-cta rounded-full bg-navy-900 px-6 py-2.5 text-sm font-bold text-white hover:bg-navy-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
            >
              {dict.common.next}
            </button>
          ) : (
            <button
              type="submit"
              disabled={!consent || status === "sending"}
              className="btn-cta rounded-full bg-gold-500 px-6 py-2.5 text-sm font-bold text-navy-950 hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
            >
              {status === "sending" ? dict.common.sending : dict.register.submitApplication}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
