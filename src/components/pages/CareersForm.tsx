"use client";

import { useState, type FormEvent } from "react";
import { PartyPopper, TriangleAlert } from "lucide-react";
import { Dictionary, Locale } from "@/lib/i18n";
import { submitForm } from "@/lib/forms";

type Status = "idle" | "sending" | "success" | "error";

export default function CareersForm({ dict }: { locale: Locale; dict: Dictionary }) {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    coverLetter: "",
    botcheck: "",
  });

  const inputClass =
    "w-full rounded-lg border border-navy-900/15 px-3 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500";
  const labelClass = "mb-1.5 block text-sm font-semibold text-navy-900";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.botcheck) return;
    setStatus("sending");
    const result = await submitForm("/careers.php", "New Job Application — IFP-ZTF", {
      name: form.name,
      email: form.email,
      phone: form.phone,
      position: form.position,
      coverLetter: form.coverLetter,
    });
    setStatus(result.ok ? "success" : "error");
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-navy-900/10 bg-white p-8 text-center shadow-sm">
        <PartyPopper className="mx-auto text-gold-500" size={36} />
        <h3 className="mt-3 text-lg font-bold text-navy-900">{dict.careers.successTitle}</h3>
        <p className="mt-2 text-navy-900/70">{dict.careers.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm sm:p-8">
      <input
        type="text"
        value={form.botcheck}
        onChange={(e) => setForm((f) => ({ ...f, botcheck: e.target.value }))}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>{dict.contact.name}</label>
          <input
            required
            className={inputClass}
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
        </div>
        <div>
          <label className={labelClass}>{dict.common.email}</label>
          <input
            required
            type="email"
            className={inputClass}
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </div>
        <div>
          <label className={labelClass}>{dict.register.phone}</label>
          <input
            required
            type="tel"
            className={inputClass}
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          />
        </div>
        <div>
          <label className={labelClass}>{dict.careers.position}</label>
          <input
            required
            className={inputClass}
            value={form.position}
            onChange={(e) => setForm((f) => ({ ...f, position: e.target.value }))}
          />
        </div>
      </div>
      <div className="mt-4">
        <label className={labelClass}>{dict.careers.coverLetter}</label>
        <p className="mb-2 text-xs text-navy-900/60">{dict.careers.cvNote}</p>
        <textarea
          required
          rows={5}
          className={inputClass}
          value={form.coverLetter}
          onChange={(e) => setForm((f) => ({ ...f, coverLetter: e.target.value }))}
        />
      </div>
      {status === "error" && (
        <p className="mt-4 flex items-center gap-2 text-sm text-red-600">
          <TriangleAlert size={16} /> {dict.register.errorBody}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-cta mt-6 w-full rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white hover:bg-navy-700 disabled:opacity-50 disabled:hover:scale-100 sm:w-auto"
      >
        {status === "sending" ? dict.common.sending : dict.careers.submitApplication}
      </button>
    </form>
  );
}
