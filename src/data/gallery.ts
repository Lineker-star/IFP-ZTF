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
  image: string;
  gradient: [string, string]; // low-res placeholder shown while the photo loads
};

export const galleryItems: GalleryItem[] = [
  {
    id: "g-02",
    category: "agronomy",
    titleFr: "Mécanisation agricole",
    titleEn: "Agricultural mechanisation",
    image: "/images/image-02.jpg",
    gradient: ["#1d3690", "#050b1f"],
  },
  {
    id: "g-03",
    category: "agronomy",
    titleFr: "Développement durable et énergies renouvelables",
    titleEn: "Sustainable development and renewable energy",
    image: "/images/image-03.jpg",
    gradient: ["#2647b0", "#0a1435"],
  },
  {
    id: "g-04",
    category: "technology",
    titleFr: "Chantier et engins de génie civil",
    titleEn: "Construction site and heavy equipment",
    image: "/images/image-04.jpg",
    gradient: ["#101d4d", "#050b1f"],
  },
  {
    id: "g-06",
    category: "technology",
    titleFr: "Atelier de soudure — constructions métalliques",
    titleEn: "Welding workshop — metal constructions",
    image: "/images/image-06.jpg",
    gradient: ["#16296b", "#050b1f"],
  },
  {
    id: "g-07",
    category: "technology",
    titleFr: "Maintenance industrielle",
    titleEn: "Industrial maintenance",
    image: "/images/image-07.jpg",
    gradient: ["#1d3690", "#101d4d"],
  },
  {
    id: "g-08",
    category: "technology",
    titleFr: "Mécanique et électrotechnique",
    titleEn: "Mechanics and electrotechnics",
    image: "/images/image-08.jpg",
    gradient: ["#0a1435", "#050b1f"],
  },
  {
    id: "g-09",
    category: "technology",
    titleFr: "Salle informatique — campus IFP-ZTF",
    titleEn: "Computer lab — IFP-ZTF campus",
    image: "/images/image-09.jpg",
    gradient: ["#f2b705", "#101d4d"],
  },
  {
    id: "g-10",
    category: "technology",
    titleFr: "Salle informatique — travaux pratiques",
    titleEn: "Computer lab — practical training",
    image: "/images/image-10.jpg",
    gradient: ["#f5c633", "#16296b"],
  },
  {
    id: "g-17",
    category: "technology",
    titleFr: "Découpe et travail des métaux",
    titleEn: "Metal cutting and fabrication",
    image: "/images/image-17.jpg",
    gradient: ["#16296b", "#050b1f"],
  },
  {
    id: "g-05",
    category: "communication",
    titleFr: "Studio de production radio",
    titleEn: "Radio production studio",
    image: "/images/image-05.jpg",
    gradient: ["#f8d666", "#1d3690"],
  },
  {
    id: "g-16",
    category: "paramedical",
    titleFr: "Équipe paramédicale en formation",
    titleEn: "Paramedical team in training",
    image: "/images/image-16.jpg",
    gradient: ["#101d4d", "#f2b705"],
  },
  {
    id: "g-01",
    category: "humanSciences",
    titleFr: "Cérémonie de matriculation des étudiants",
    titleEn: "Student matriculation ceremony",
    image: "/images/image-01.jpg",
    gradient: ["#16296b", "#f8d666"],
  },
  {
    id: "g-11",
    category: "humanSciences",
    titleFr: "Étudiants IU-ZTF sur le campus",
    titleEn: "IU-ZTF students on campus",
    image: "/images/image-11.jpg",
    gradient: ["#1d3690", "#f2b705"],
  },
  {
    id: "g-12",
    category: "humanSciences",
    titleFr: "Défilé officiel à Bertoua",
    titleEn: "Official parade in Bertoua",
    image: "/images/image-12.jpg",
    gradient: ["#2647b0", "#f5c633"],
  },
  {
    id: "g-13",
    category: "humanSciences",
    titleFr: "Célébration des étudiants IU-ZTF",
    titleEn: "IU-ZTF students celebrating",
    image: "/images/image-13.jpg",
    gradient: ["#050b1f", "#f2b705"],
  },
  {
    id: "g-14",
    category: "humanSciences",
    titleFr: "Rassemblement des étudiants à Bertoua",
    titleEn: "Student gathering in Bertoua",
    image: "/images/image-14.jpg",
    gradient: ["#101d4d", "#f8d666"],
  },
  {
    id: "g-15",
    category: "humanSciences",
    titleFr: "Salle de classe — travaux dirigés",
    titleEn: "Classroom — coursework session",
    image: "/images/image-15.jpg",
    gradient: ["#16296b", "#f2b705"],
  },
  {
    id: "g-18",
    category: "economics",
    titleFr: "Cérémonie de remise des diplômes",
    titleEn: "Diploma award ceremony",
    image: "/images/image-18.jpg",
    gradient: ["#0a1435", "#f5c633"],
  },
  {
    id: "g-19",
    category: "economics",
    titleFr: "Cérémonie officielle en tenue de gala",
    titleEn: "Formal ceremony in gala attire",
    image: "/images/image-19.jpg",
    gradient: ["#101d4d", "#f8d666"],
  },
  {
    id: "g-20",
    category: "economics",
    titleFr: "Cérémonie de remise des diplômes — extérieur",
    titleEn: "Diploma award ceremony — outdoors",
    image: "/images/image-20.jpg",
    gradient: ["#1d3690", "#f2b705"],
  },
  {
    id: "g-21",
    category: "economics",
    titleFr: "Étudiants en tenue formelle",
    titleEn: "Students in formal attire",
    image: "/images/image-21.jpg",
    gradient: ["#2647b0", "#f8d666"],
  },
];
