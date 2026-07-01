export type GalleryCategory =
  | "agronomy"
  | "technology"
  | "communication"
  | "paramedical"
  | "humanSciences"
  | "economics";

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  titleFr: string;
  titleEn: string;
  gradient: [string, string];
};

export const galleryItems: GalleryItem[] = [
  { id: "g1", category: "agronomy", titleFr: "Atelier de production végétale — Ndoumbi", titleEn: "Plant production workshop — Ndoumbi", gradient: ["#1d3690", "#050b1f"] },
  { id: "g2", category: "agronomy", titleFr: "Élevage et pisciculture — Koumé", titleEn: "Livestock and fish farming — Koumé", gradient: ["#2647b0", "#0a1435"] },
  { id: "g3", category: "technology", titleFr: "Salle informatique — Birpondo", titleEn: "Computer lab — Birpondo", gradient: ["#f2b705", "#101d4d"] },
  { id: "g4", category: "technology", titleFr: "Atelier d'électrotechnique", titleEn: "Electrotechnics workshop", gradient: ["#f5c633", "#16296b"] },
  { id: "g5", category: "communication", titleFr: "Studio de production multimédia", titleEn: "Multimedia production studio", gradient: ["#f8d666", "#1d3690"] },
  { id: "g6", category: "communication", titleFr: "Plateau radio-télévision", titleEn: "Radio & TV set", gradient: ["#f2b705", "#050b1f"] },
  { id: "g7", category: "paramedical", titleFr: "Salle de soins — travaux pratiques", titleEn: "Care room — practical training", gradient: ["#101d4d", "#f2b705"] },
  { id: "g8", category: "paramedical", titleFr: "Formation premiers secours", titleEn: "First aid training", gradient: ["#0a1435", "#f5c633"] },
  { id: "g9", category: "humanSciences", titleFr: "Atelier de couture et stylisme", titleEn: "Sewing & styling workshop", gradient: ["#16296b", "#f8d666"] },
  { id: "g10", category: "humanSciences", titleFr: "Cuisine pédagogique — pâtisserie", titleEn: "Teaching kitchen — pastry", gradient: ["#1d3690", "#f2b705"] },
  { id: "g11", category: "economics", titleFr: "Salle de comptabilité informatisée", titleEn: "Computerized accounting room", gradient: ["#2647b0", "#f5c633"] },
  { id: "g12", category: "economics", titleFr: "Séance de gestion de projets", titleEn: "Project management session", gradient: ["#050b1f", "#f2b705"] },
];
