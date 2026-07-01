// Central config for values that change often (admission year, contacts).
// Update here — nowhere else — to roll the site forward each year.

export const siteConfig = {
  domain: "www.ifp-ztf.site",
  admissionYear: "2025–2026",
  regulatoryRef: "000228/MINEFOP/SG/DFOP/SDGSF/CSACD/CBAC",
  preRegistrationFeeFcfa: 35000,
  campuses: [
    { name: "Ndoumbi", city: "Bertoua", landmark: undefined as { fr: string; en: string } | undefined },
    { name: "Koumé", city: "Bertoua", landmark: { fr: "En face de la Hope Clinic", en: "Opposite the Hope Clinic" } },
    { name: "Birpondo", city: "Bertoua", landmark: undefined as { fr: string; en: string } | undefined },
  ],
  phones: [
    "+237 691 45 96 11",
    "+237 690 35 53 29",
    "+237 695 15 14 86",
    "+237 657 54 65 43",
    "+237 699 99 31 47",
    "+237 675 32 75 80",
    "+237 651 58 85 86",
    "+237 666 97 79 08",
    "+237 696 97 79 08",
    "+237 672 18 72 59",
    "+237 690 50 63 04",
    "+237 679 42 47 10",
  ],
  primaryPhoneCount: 5,
  whatsappNumber: "237691459611",
  emails: [
    "info@ifpztf-ndoumbi.org",
    "info@ztfuniversity.com",
    "ztfuniversityinstitute@gmail.com",
  ],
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
