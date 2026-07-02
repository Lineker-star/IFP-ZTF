export type BlogPost = {
  slug: string;
  date: string; // ISO
  titleFr: string;
  titleEn: string;
  excerptFr: string;
  excerptEn: string;
  bodyFr: string[];
  bodyEn: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "admissions-ouvertes-2025-2026",
    date: "2025-08-01",
    titleFr: "Admissions ouvertes pour l'année académique 2025–2026",
    titleEn: "Admissions Open for the 2025–2026 Academic Year",
    excerptFr:
      "L'IFP-ZTF ouvre ses inscriptions pour plus de 70 spécialités réparties entre l'IFPDD-ZTF et l'IFPSH-ZTF.",
    excerptEn:
      "IFP-ZTF is now accepting applications for 70+ specialties across IFPDD-ZTF and IFPSH-ZTF.",
    bodyFr: [
      "Les Instituts de Formation Professionnelle Zacharias Tanee Fomum (IFP-ZTF) annoncent l'ouverture des admissions pour l'année académique 2025–2026 sur ses trois campus de Bertoua : Koumé-Bonis, Birpondo et CMCI.",
      "Quel que soit votre niveau d'éducation, une spécialité vous est accessible parmi plus de 70 filières réparties entre l'Institut de Formation Professionnelle pour le Développement Durable (IFPDD-ZTF) et l'Institut de Formation Professionnelle en Sciences Humaines (IFPSH-ZTF).",
      "La pré-inscription est fixée à 35 000 FCFA et couvre la visite médicale, la carte d'étudiant, le code de conduite et le T-shirt de l'école. Consultez la page Admission & Frais pour la liste complète des pièces à fournir.",
    ],
    bodyEn: [
      "The Zacharias Tanee Fomum Institutes of Vocational Training (IFP-ZTF) announce that admissions are now open for the 2025–2026 academic year across its three campuses in Bertoua: Koumé-Bonis, Birpondo and CMCI.",
      "Regardless of your level of education, a specialty is accessible to you among 70+ programs split between the Institute of Vocational Training for Sustainable Development (IFPDD-ZTF) and the Institute of Vocational Training for Human Sciences (IFPSH-ZTF).",
      "Pre-registration is set at 35,000 FCFA and covers the medical check-up, student card, code of conduct and school T-shirt. See the Admission & Fees page for the full list of required documents.",
    ],
  },
  {
    slug: "stages-garantis-9-3-mois",
    date: "2025-08-15",
    titleFr: "Comprendre le modèle « 9 mois + 3 mois de stage garanti »",
    titleEn: "Understanding the \"9 Months + 3 Months Guaranteed Internship\" Model",
    excerptFr:
      "Zoom sur la formule qui permet à nos étudiants d'obtenir un CQP ou un DQP en un an, avec une insertion professionnelle rapide.",
    excerptEn:
      "A closer look at the model that lets our students earn a CQP or DQP in one year, with fast professional integration.",
    bodyFr: [
      "Chaque spécialité de l'IFP-ZTF suit le même rythme : 9 mois de cours pratiques suivis de 3 mois de stage garanti en entreprise.",
      "Pour certaines filières, notamment en agronomie, des opportunités de stage à l'étranger sont disponibles, offrant une expérience internationale précieuse.",
      "À l'issue de la formation, les étudiants obtiennent un Certificat de Qualification Professionnelle (CQP) ou un Diplôme de Qualification Professionnelle (DQP), reconnu par le MINEFOP.",
    ],
    bodyEn: [
      "Every IFP-ZTF specialty follows the same rhythm: 9 months of practical coursework followed by 3 months of guaranteed internship with a partner company.",
      "For select fields, notably agronomy, internship opportunities abroad are available, offering valuable international experience.",
      "At the end of the program, students earn a Certificat de Qualification Professionnelle (CQP) or a Diplôme de Qualification Professionnelle (DQP), recognized by MINEFOP.",
    ],
  },
];
