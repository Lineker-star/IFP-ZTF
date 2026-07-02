// Central config for values that change often (admission year, contacts).
// Update here — nowhere else — to roll the site forward each year.

export const siteConfig = {
  domain: "www.ifp-ztf.site",
  // Static-export fallback shown until AdmissionsBadge (src/components/ui/AdmissionsBadge.tsx)
  // computes the live academic year client-side. Not the source of truth — see that file.
  admissionYear: "2025–2026",
  regulatoryRef: "000228/MINEFOP/SG/DFOP/SDGSF/CSACD/CBAC",
  preRegistrationFeeFcfa: 35000,
  campuses: [
    { name: "Koumé-Bonis", city: "Bertoua", landmark: undefined as { fr: string; en: string } | undefined },
    { name: "Birpondo", city: "Bertoua", landmark: undefined as { fr: string; en: string } | undefined },
    { name: "CMCI", city: "Bertoua", landmark: undefined as { fr: string; en: string } | undefined },
  ],
  phones: [
    "+237 690 355 329",
    "+237 696 977 908",
    "+237 695 143 980",
    "+237 691 257 931",
    "+237 695 151 486",
    "+237 673 633 015",
  ],
  primaryPhoneCount: 6,
  whatsappNumber: "237690355329",
  emails: ["ifp-ztf@gmail.com", "info@ifp-ztf.com"],
  legacySite: "https://www.ifpztf-ndoumbi.org",
  socials: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    twitter: "https://www.twitter.com/",
  },
  sisterInstitutions: [
    {
      name: "ZTF University",
      url: "https://www.ztfuniversity.com",
      descFr: "Établissement d'enseignement supérieur du réseau ZTF.",
      descEn: "Higher-education institution within the ZTF network.",
    },
    {
      name: "EMS-ZTF",
      url: "https://www.ems-ztf.site",
      descFr: "École partenaire au sein du réseau d'institutions ZTF.",
      descEn: "Partner school within the ZTF network of institutions.",
    },
    {
      name: "WC Science",
      url: "https://www.wcscience.site",
      descFr: "Institution partenaire au sein du réseau ZTF.",
      descEn: "Partner institution within the ZTF network.",
    },
    {
      name: "ZTF Foundation",
      url: "https://www.ztffoundation.org",
      descFr: "Fondation associée soutenant les initiatives du réseau ZTF.",
      descEn: "Affiliated foundation supporting ZTF network initiatives.",
    },
    {
      name: "Acadexa",
      url: "https://www.acadexa.site",
      descFr: "Plateforme partenaire au sein du réseau ZTF.",
      descEn: "Partner platform within the ZTF network.",
    },
  ],
  stats: [
    { value: 70, suffix: "+", labelFr: "Spécialités", labelEn: "Specialties" },
    { value: 2, suffix: "", labelFr: "Instituts", labelEn: "Institutes" },
    { value: 3, suffix: "", labelFr: "Campus", labelEn: "Campuses" },
    { value: 9, suffix: "+3", labelFr: "Mois de formation", labelEn: "Month Program" },
  ],
} as const;
