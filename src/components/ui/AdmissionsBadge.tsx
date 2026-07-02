"use client";

import { useEffect, useState } from "react";
import { Dictionary, interpolate } from "@/lib/i18n";
import { siteConfig } from "@/data/site-config";

// Academic year runs Sept 1 - Aug 31. From July 1 each year the site
// should announce the upcoming year (starting that September) through
// June 30 of the following year.
function computeAdmissionYearLabel(): string {
  const now = new Date();
  const month = now.getMonth() + 1; // 1-12
  const year = now.getFullYear();
  const admissionYear = month >= 7 ? year : year - 1;
  return `${admissionYear}–${admissionYear + 1}`;
}

export default function AdmissionsBadge({ dict }: { dict: Dictionary }) {
  // This is a static export — there's no per-request server clock, so the
  // page is prerendered once at build time and can go stale for months.
  // siteConfig.admissionYear is a deterministic fallback (identical on
  // the prerendered HTML and the client's first paint, avoiding a
  // hydration mismatch); useEffect swaps in the real, browser-clock-based
  // year immediately after mount.
  const [label, setLabel] = useState<string>(siteConfig.admissionYear);

  useEffect(() => {
    // Intentional: this reads the visitor's system clock, an external
    // source the static export cannot know at build time. There is no
    // user event to hook into instead — the value must be computed once
    // on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLabel(computeAdmissionYearLabel());
  }, []);

  return <>{interpolate(dict.home.admissionBannerTitle, { year: label })}</>;
}
