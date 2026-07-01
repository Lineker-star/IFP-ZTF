"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Dictionary } from "@/lib/i18n";

export default function PhoneList({ dict }: { dict: Dictionary }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? siteConfig.phones : siteConfig.phones.slice(0, siteConfig.primaryPhoneCount);

  return (
    <div>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {visible.map((phone) => (
          <li key={phone}>
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 rounded-lg border border-navy-900/10 px-3 py-2 text-sm text-navy-900 hover:border-gold-500 hover:text-gold-600"
            >
              <Phone size={14} className="text-gold-500" />
              {phone}
            </a>
          </li>
        ))}
      </ul>
      {siteConfig.phones.length > siteConfig.primaryPhoneCount && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 text-sm font-semibold text-navy-900 underline-offset-2 hover:text-gold-500 hover:underline"
        >
          {expanded ? dict.common.hideNumbers : dict.common.viewAllNumbers}
        </button>
      )}
    </div>
  );
}
