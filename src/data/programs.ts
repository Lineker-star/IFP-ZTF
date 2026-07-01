// Single source of truth for every specialty offered across both institutes.
// Every page (catalog, institute pages, admission/fees tables, registration
// dropdowns) must import from here — never duplicate this data.

export type InstituteSlug = "sustainable-development" | "human-sciences";

export type Program = {
  id: string;
  institute: InstituteSlug;
  field: { fr: string; en: string };
  name: { fr: string; en: string };
  minRequirement: { fr: string; en: string };
  feeMinFcfa: number;
  feeMaxFcfa: number;
  notes?: { fr: string; en: string };
};

export const institutes: Record<
  InstituteSlug,
  {
    shortFr: string;
    shortEn: string;
    fullFr: string;
    fullEn: string;
    acronym: string;
    feeMinFcfa: number;
    feeMaxFcfa: number;
  }
> = {
  "sustainable-development": {
    shortFr: "IFPDD-ZTF",
    shortEn: "ZTF-IVTSD",
    fullFr: "Institut de Formation Professionnelle pour le Développement Durable ZTF",
    fullEn: "ZTF Institute of Vocational Training for Sustainable Development",
    acronym: "IFPDD-ZTF",
    feeMinFcfa: 200000,
    feeMaxFcfa: 500000,
  },
  "human-sciences": {
    shortFr: "IFPSH-ZTF",
    shortEn: "ZTF-IVTHS",
    fullFr: "Institut de Formation Professionnelle en Sciences Humaines ZTF",
    fullEn: "ZTF Institute of Vocational Training for Human Sciences",
    acronym: "IFPSH-ZTF",
    feeMinFcfa: 70000,
    feeMaxFcfa: 400000,
  },
};

const abroadNote = {
  fr: "Des opportunités de stage à l'étranger sont disponibles pour cette filière.",
  en: "Internship opportunities abroad are available for this field.",
};

export const programs: Program[] = [
  // ---------------------------------------------------------------------
  // INSTITUTE I — Sustainable Development (IFPDD-ZTF) — Field of Agronomy
  // ---------------------------------------------------------------------
  {
    id: "agropastoral-advisory",
    institute: "sustainable-development",
    field: { fr: "Agronomie", en: "Agronomy" },
    name: { fr: "Conseil Agropastoral", en: "Agropastoral Advisory" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 200000,
    notes: abroadNote,
  },
  {
    id: "agropastoral-entrepreneurship",
    institute: "sustainable-development",
    field: { fr: "Agronomie", en: "Agronomy" },
    name: { fr: "Entreprenariat Agropastoral", en: "Agropastoral Entrepreneurship" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 200000,
    notes: abroadNote,
  },
  {
    id: "plant-production",
    institute: "sustainable-development",
    field: { fr: "Agronomie", en: "Agronomy" },
    name: { fr: "Production Végétale", en: "Plant Production" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 200000,
    notes: abroadNote,
  },
  {
    id: "animal-production",
    institute: "sustainable-development",
    field: { fr: "Agronomie", en: "Agronomy" },
    name: { fr: "Production Animale", en: "Animal Production" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 200000,
    notes: abroadNote,
  },
  {
    id: "agriculture",
    institute: "sustainable-development",
    field: { fr: "Agronomie", en: "Agronomy" },
    name: { fr: "Agriculture", en: "Agriculture" },
    minRequirement: { fr: "CEP / FSLC", en: "CEP / FSLC" },
    feeMinFcfa: 150000,
    feeMaxFcfa: 150000,
    notes: abroadNote,
  },
  {
    id: "apiculture",
    institute: "sustainable-development",
    field: { fr: "Agronomie", en: "Agronomy" },
    name: { fr: "Apiculture", en: "Apiculture" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 200000,
    notes: abroadNote,
  },
  {
    id: "livestock-farming",
    institute: "sustainable-development",
    field: { fr: "Agronomie", en: "Agronomy" },
    name: { fr: "Élevage", en: "Livestock Farming" },
    minRequirement: { fr: "CEP / FSLC", en: "CEP / FSLC" },
    feeMinFcfa: 150000,
    feeMaxFcfa: 150000,
    notes: abroadNote,
  },
  {
    id: "agricultural-mechanisation",
    institute: "sustainable-development",
    field: { fr: "Agronomie", en: "Agronomy" },
    name: { fr: "Mécanisation Agricole", en: "Agricultural Mechanisation" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 200000,
    notes: abroadNote,
  },
  {
    id: "pisciculture",
    institute: "sustainable-development",
    field: { fr: "Agronomie", en: "Agronomy" },
    name: { fr: "Pisciculture", en: "Pisciculture" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 200000,
    notes: abroadNote,
  },
  {
    id: "agro-food-processing",
    institute: "sustainable-development",
    field: { fr: "Agronomie", en: "Agronomy" },
    name: { fr: "Transformation Agro-alimentaire", en: "Agro-Food Processing" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 200000,
    notes: abroadNote,
  },
  {
    id: "agricultural-project-management",
    institute: "sustainable-development",
    field: { fr: "Agronomie", en: "Agronomy" },
    name: { fr: "Gestion des Projets Agricoles", en: "Agricultural Project Management" },
    minRequirement: { fr: "GCE A/L / BACC", en: "GCE A/L / BACC" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
    notes: abroadNote,
  },

  // ---------------------------------------------------------------------
  // INSTITUTE I — Field of Applied Technology
  // ---------------------------------------------------------------------
  {
    id: "office-automation",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Secrétariat Bureautique", en: "Office Automation" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 225000,
    feeMaxFcfa: 250000,
  },
  {
    id: "graphics-design",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Infographie", en: "Graphics Design" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },
  {
    id: "computer-maintenance-networking",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Maintenance Informatique et Réseaux", en: "Computer Maintenance & Networking" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 300000,
    feeMaxFcfa: 300000,
  },
  {
    id: "networks-telecommunications",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Réseaux et Télécommunications", en: "Networks & Telecommunications" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 300000,
    feeMaxFcfa: 300000,
  },
  {
    id: "web-app-development",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Création des Sites Web et Applications", en: "Web & Application Development" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 275000,
    feeMaxFcfa: 275000,
  },
  {
    id: "cloud-computing",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Cloud Computing", en: "Cloud Computing" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 500000,
    feeMaxFcfa: 500000,
  },
  {
    id: "cyber-security",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Cyber Sécurité", en: "Cyber Security" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 275000,
    feeMaxFcfa: 275000,
  },
  {
    id: "digital-marketing",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Marketing Digital", en: "Digital Marketing" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 275000,
    feeMaxFcfa: 275000,
  },
  {
    id: "community-manager",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Community Manager", en: "Community Manager" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },
  {
    id: "it-project-management",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Gestion des Projets Informatiques", en: "IT Project Management" },
    minRequirement: { fr: "Licence Pro / Bachelor", en: "Bachelor / Licence Pro" },
    feeMinFcfa: 400000,
    feeMaxFcfa: 400000,
  },
  {
    id: "electrical-work-building",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Électricité en Bâtiment", en: "Electrical Work in Building" },
    minRequirement: { fr: "CAP / GCE O/L", en: "CAP / GCE O/L" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },
  {
    id: "electrotechnics",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Électrotechnique", en: "Electrotechnic(s)" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 250000,
  },
  {
    id: "auto-mechanics",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Mécanique Automobile", en: "Auto Mechanic(s)" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },
  {
    id: "plumbering",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Plomberie", en: "Plumbering" },
    minRequirement: { fr: "FSLC / CEP", en: "FSLC / CEP" },
    feeMinFcfa: 150000,
    feeMaxFcfa: 150000,
  },
  {
    id: "local-materials-construction",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Construction en Matériaux Locaux (Maçonnerie)", en: "Local Materials Construction / Masonry" },
    minRequirement: { fr: "FSLC / CEP / GCE O/L / BEPC", en: "FSLC / CEP / GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 200000,
  },
  {
    id: "metal-constructions",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Constructions Métalliques", en: "Metal Constructions" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 250000,
  },
  {
    id: "carpentry",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Menuiserie", en: "Carpentry" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 225000,
    feeMaxFcfa: 225000,
  },
  {
    id: "cabinetmaking",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Ébénisterie", en: "Cabinetmaking" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 225000,
    feeMaxFcfa: 225000,
  },
  {
    id: "wood-works",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Transformation du Bois", en: "Wood Works" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 225000,
    feeMaxFcfa: 225000,
  },
  {
    id: "topography-sd",
    institute: "sustainable-development",
    field: { fr: "Technologies Appliquées", en: "Applied Technology" },
    name: { fr: "Topographie", en: "Topography" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },

  // ---------------------------------------------------------------------
  // INSTITUTE I — Field of Communication
  // ---------------------------------------------------------------------
  {
    id: "multimedia-production",
    institute: "sustainable-development",
    field: { fr: "Communication", en: "Communication" },
    name: { fr: "Production Multimédia", en: "Multimedia Production" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 300000,
  },
  {
    id: "continuity-animation",
    institute: "sustainable-development",
    field: { fr: "Communication", en: "Communication" },
    name: { fr: "Animations", en: "Continuity / Animation" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 225000,
    feeMaxFcfa: 300000,
  },
  {
    id: "radio-tv-broadcasting",
    institute: "sustainable-development",
    field: { fr: "Communication", en: "Communication" },
    name: { fr: "Diffusion Radio et Télévision", en: "Radio & TV Broadcasting" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 225000,
    feeMaxFcfa: 250000,
  },
  {
    id: "rural-urban-communication",
    institute: "sustainable-development",
    field: { fr: "Communication", en: "Communication" },
    name: { fr: "Communications Rurale et Urbaine", en: "Rural & Urban Communication" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 225000,
  },
  {
    id: "communication-for-development",
    institute: "sustainable-development",
    field: { fr: "Communication", en: "Communication" },
    name: { fr: "Communication pour le Développement", en: "Communication for Development" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 225000,
  },
  {
    id: "communication-behavioral-change",
    institute: "sustainable-development",
    field: { fr: "Communication", en: "Communication" },
    name: {
      fr: "Communication pour le Changement Comportemental",
      en: "Communication for Behavioral Change",
    },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 225000,
  },
  {
    id: "translation-interpretation",
    institute: "sustainable-development",
    field: { fr: "Communication", en: "Communication" },
    name: { fr: "Traduction & Interprétation", en: "Translation & Interpretation" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },
  {
    id: "bilingual-communication",
    institute: "sustainable-development",
    field: { fr: "Communication", en: "Communication" },
    name: { fr: "Communication Bilingue", en: "Bilingual Communication" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },
  {
    id: "film-production",
    institute: "sustainable-development",
    field: { fr: "Communication", en: "Communication" },
    name: { fr: "Production Cinématographique", en: "Film Production" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },

  // ---------------------------------------------------------------------
  // INSTITUTE II — Human Sciences (IFPSH-ZTF) — Paramedical Field
  // ---------------------------------------------------------------------
  {
    id: "medical-secretary",
    institute: "human-sciences",
    field: { fr: "Para-médical", en: "Paramedical" },
    name: { fr: "Secrétariat Médical", en: "Secretariat (Medical Secretary)" },
    minRequirement: { fr: "CEP / FSLC", en: "CEP / FSLC" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },
  {
    id: "first-aid-emergency-care",
    institute: "human-sciences",
    field: { fr: "Para-médical", en: "Paramedical" },
    name: { fr: "Premier Secours et Soins d'Urgence", en: "First Aid & Emergency Care" },
    minRequirement: { fr: "CEP / FSLC", en: "CEP / FSLC" },
    feeMinFcfa: 75000,
    feeMaxFcfa: 75000,
  },
  {
    id: "preventive-health-consultant",
    institute: "human-sciences",
    field: { fr: "Para-médical", en: "Paramedical" },
    name: { fr: "Consultant en Santé Préventive", en: "Preventive Health Consultant" },
    minRequirement: { fr: "CEP / FSLC", en: "CEP / FSLC" },
    feeMinFcfa: 100000,
    feeMaxFcfa: 100000,
  },
  {
    id: "home-care",
    institute: "human-sciences",
    field: { fr: "Para-médical", en: "Paramedical" },
    name: { fr: "Auxiliaire de Vie", en: "Home Care" },
    minRequirement: { fr: "BEPC / GCE O/L", en: "BEPC / GCE O/L" },
    feeMinFcfa: 150000,
    feeMaxFcfa: 200000,
  },
  {
    id: "physiotherapy-assistant",
    institute: "human-sciences",
    field: { fr: "Para-médical", en: "Paramedical" },
    name: { fr: "Assistant de Kinésithérapie", en: "Physiotherapy Assistant" },
    minRequirement: { fr: "BEPC / GCE O/L", en: "BEPC / GCE O/L" },
    feeMinFcfa: 300000,
    feeMaxFcfa: 300000,
  },
  {
    id: "pharmacy-technician",
    institute: "human-sciences",
    field: { fr: "Para-médical", en: "Paramedical" },
    name: { fr: "Commis de Pharmacie", en: "Pharmacy Technician (Commis de Pharmacie)" },
    minRequirement: { fr: "BEPC / GCE O/L", en: "BEPC / GCE O/L" },
    feeMinFcfa: 150000,
    feeMaxFcfa: 250000,
  },
  {
    id: "dental-assistant",
    institute: "human-sciences",
    field: { fr: "Para-médical", en: "Paramedical" },
    name: { fr: "Assistant Dentaire", en: "Dental Assistant" },
    minRequirement: { fr: "Probatoire / GCE O/L", en: "Probatoire / GCE O/L" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 250000,
  },
  {
    id: "medical-representative",
    institute: "human-sciences",
    field: { fr: "Para-médical", en: "Paramedical" },
    name: { fr: "Délégués Médicaux", en: "Medical Representative" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 300000,
    feeMaxFcfa: 350000,
  },
  {
    id: "paramedic-ambulancier",
    institute: "human-sciences",
    field: { fr: "Para-médical", en: "Paramedical" },
    name: { fr: "Ambulancier", en: "Paramedic (Ambulancier)" },
    minRequirement: {
      fr: "BEPC / GCE O/L + Permis de conduire (2 ans) + 18 ans révolus",
      en: "BEPC / GCE O/L + Driving Licence (2 yrs) + 18 yrs old",
    },
    feeMinFcfa: 200000,
    feeMaxFcfa: 200000,
  },
  {
    id: "hospital-attendant",
    institute: "human-sciences",
    field: { fr: "Para-médical", en: "Paramedical" },
    name: { fr: "Brancardier", en: "Hospital Attendant" },
    minRequirement: { fr: "Aucun diplôme requis", en: "No diploma required" },
    feeMinFcfa: 70000,
    feeMaxFcfa: 75000,
  },
  {
    id: "embalmer",
    institute: "human-sciences",
    field: { fr: "Para-médical", en: "Paramedical" },
    name: { fr: "Embaumeur", en: "Embalmer" },
    minRequirement: { fr: "FSLC / CEP", en: "FSLC / CEP" },
    feeMinFcfa: 70000,
    feeMaxFcfa: 70000,
  },
  {
    id: "mortuary-attendant",
    institute: "human-sciences",
    field: { fr: "Para-médical", en: "Paramedical" },
    name: { fr: "Agent Mortuaire", en: "Mortuary Attendant" },
    minRequirement: { fr: "FSLC / CEP", en: "FSLC / CEP" },
    feeMinFcfa: 70000,
    feeMaxFcfa: 70000,
  },

  // ---------------------------------------------------------------------
  // INSTITUTE II — Field of Human Sciences
  // ---------------------------------------------------------------------
  {
    id: "esthetics-cosmetics",
    institute: "human-sciences",
    field: { fr: "Sciences Humaines", en: "Human Sciences" },
    name: { fr: "Esthétique Cosmétique", en: "Esthetics & Cosmetics" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },
  {
    id: "sewing-styling",
    institute: "human-sciences",
    field: { fr: "Sciences Humaines", en: "Human Sciences" },
    name: { fr: "Couture et Stylisme", en: "Sewing & Styling" },
    minRequirement: { fr: "FSLC / CEP / BEPC / GCE O/L", en: "FSLC / CEP / BEPC / GCE O/L" },
    feeMinFcfa: 100000,
    feeMaxFcfa: 250000,
  },
  {
    id: "pastry-production",
    institute: "human-sciences",
    field: { fr: "Sciences Humaines", en: "Human Sciences" },
    name: { fr: "Production Pâtissière", en: "Pastry Production" },
    minRequirement: { fr: "FSLC / CEP", en: "FSLC / CEP" },
    feeMinFcfa: 100000,
    feeMaxFcfa: 100000,
  },
  {
    id: "tourism",
    institute: "human-sciences",
    field: { fr: "Sciences Humaines", en: "Human Sciences" },
    name: { fr: "Tourisme", en: "Tourism" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 200000,
  },
  {
    id: "hotel-management-gastronomy",
    institute: "human-sciences",
    field: { fr: "Sciences Humaines", en: "Human Sciences" },
    name: { fr: "Gestion Hôtelière & Gastronomie", en: "Hotel Management & Gastronomy" },
    minRequirement: { fr: "GCE O/L / BEPC", en: "GCE O/L / BEPC" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },
  {
    id: "household-expertise",
    institute: "human-sciences",
    field: { fr: "Sciences Humaines", en: "Human Sciences" },
    name: { fr: "Expertise Ménagère", en: "Household Expertise" },
    minRequirement: { fr: "Aucun diplôme / FSLC / CEP", en: "No diploma / FSLC / CEP" },
    feeMinFcfa: 80000,
    feeMaxFcfa: 100000,
  },
  {
    id: "humanitarian-controller",
    institute: "human-sciences",
    field: { fr: "Sciences Humaines", en: "Human Sciences" },
    name: { fr: "Contrôleur Humanitaire", en: "Humanitarian Controller" },
    minRequirement: { fr: "BEPC / GCE O/L", en: "BEPC / GCE O/L" },
    feeMinFcfa: 300000,
    feeMaxFcfa: 300000,
  },
  {
    id: "humanitarian-inspector",
    institute: "human-sciences",
    field: { fr: "Sciences Humaines", en: "Human Sciences" },
    name: { fr: "Inspecteur Humanitaire", en: "Humanitarian Inspector" },
    minRequirement: { fr: "BEPC / GCE O/L", en: "BEPC / GCE O/L" },
    feeMinFcfa: 300000,
    feeMaxFcfa: 300000,
  },
  {
    id: "humanitarian-administrator",
    institute: "human-sciences",
    field: { fr: "Sciences Humaines", en: "Human Sciences" },
    name: { fr: "Administrateur Humanitaire", en: "Humanitarian Administrator" },
    minRequirement: { fr: "Licence (Bachelor's Degree)", en: "Licence (Bachelor's Degree)" },
    feeMinFcfa: 400000,
    feeMaxFcfa: 400000,
  },
  {
    id: "agropastoral-conflict-management",
    institute: "human-sciences",
    field: { fr: "Sciences Humaines", en: "Human Sciences" },
    name: { fr: "Gestion des Conflits Agropastoraux", en: "Agropastoral Conflict Management" },
    minRequirement: { fr: "BEPC / GCE O/L", en: "BEPC / GCE O/L" },
    feeMinFcfa: 300000,
    feeMaxFcfa: 300000,
  },
  {
    id: "topography-hs",
    institute: "human-sciences",
    field: { fr: "Sciences Humaines", en: "Human Sciences" },
    name: { fr: "Topographie", en: "Topography" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },
  {
    id: "creation-project-management-hs",
    institute: "human-sciences",
    field: { fr: "Sciences Humaines", en: "Human Sciences" },
    name: { fr: "Montage & Gestion des Projets", en: "Creation & Project Management" },
    minRequirement: { fr: "GCE A/L / BACC", en: "GCE A/L / BACC" },
    feeMinFcfa: 300000,
    feeMaxFcfa: 350000,
  },

  // ---------------------------------------------------------------------
  // INSTITUTE II — Field of Applied Economic Sciences
  // ---------------------------------------------------------------------
  {
    id: "accounting-secretary",
    institute: "human-sciences",
    field: { fr: "Sciences Économiques Appliquées", en: "Applied Economic Sciences" },
    name: { fr: "Secrétaire Comptable", en: "Accounting Secretary" },
    minRequirement: { fr: "BEPC / GCE O/L", en: "BEPC / GCE O/L" },
    feeMinFcfa: 175000,
    feeMaxFcfa: 175000,
  },
  {
    id: "banking-insurance",
    institute: "human-sciences",
    field: { fr: "Sciences Économiques Appliquées", en: "Applied Economic Sciences" },
    name: { fr: "Banque et Assurance", en: "Banking & Insurance" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },
  {
    id: "computerized-accounting",
    institute: "human-sciences",
    field: { fr: "Sciences Économiques Appliquées", en: "Applied Economic Sciences" },
    name: { fr: "Comptabilité Informatisée de Gestion", en: "Computerized Accounting" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 300000,
  },
  {
    id: "human-resource-management",
    institute: "human-sciences",
    field: { fr: "Sciences Économiques Appliquées", en: "Applied Economic Sciences" },
    name: { fr: "Gestion des Ressources Humaines", en: "Human Resource Management" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 300000,
  },
  {
    id: "marketing-commerce-sales",
    institute: "human-sciences",
    field: { fr: "Sciences Économiques Appliquées", en: "Applied Economic Sciences" },
    name: { fr: "Marketing-Commerce-Vente", en: "Marketing, Commerce & Sales" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 200000,
    feeMaxFcfa: 200000,
  },
  {
    id: "logistic-transport",
    institute: "human-sciences",
    field: { fr: "Sciences Économiques Appliquées", en: "Applied Economic Sciences" },
    name: { fr: "Logistique et Transport", en: "Logistic & Transport" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 250000,
    feeMaxFcfa: 250000,
  },
  {
    id: "creation-project-management-eco",
    institute: "human-sciences",
    field: { fr: "Sciences Économiques Appliquées", en: "Applied Economic Sciences" },
    name: { fr: "Montage et Gestion de Projets", en: "Creation & Project Management" },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 350000,
    feeMaxFcfa: 350000,
  },

  // ---------------------------------------------------------------------
  // INSTITUTE II — Field of Law & Political Sciences
  // ---------------------------------------------------------------------
  {
    id: "ctd-administration-social-policy",
    institute: "human-sciences",
    field: { fr: "Sciences Politiques et Juridiques", en: "Law & Political Sciences" },
    name: {
      fr: "Administration des CTD et Gestion des Politiques Sociales",
      en: "Administration of Decentralized Local Authorities & Social Policy Management",
    },
    minRequirement: { fr: "BACC / GCE A/L", en: "BACC / GCE A/L" },
    feeMinFcfa: 400000,
    feeMaxFcfa: 400000,
  },
  {
    id: "health-law-administration",
    institute: "human-sciences",
    field: { fr: "Sciences Politiques et Juridiques", en: "Law & Political Sciences" },
    name: { fr: "Droit et Administration de la Santé", en: "Health Law & Administration" },
    minRequirement: { fr: "BACC / GCE O/L", en: "BACC / GCE O/L" },
    feeMinFcfa: 350000,
    feeMaxFcfa: 350000,
  },
];

export function getProgramsByInstitute(institute: InstituteSlug): Program[] {
  return programs.filter((p) => p.institute === institute);
}

export function getFieldsByInstitute(
  institute: InstituteSlug,
  locale: "fr" | "en"
): string[] {
  const fields = getProgramsByInstitute(institute).map((p) => p.field[locale]);
  return Array.from(new Set(fields));
}

export function getProgramById(id: string): Program | undefined {
  return programs.find((p) => p.id === id);
}
