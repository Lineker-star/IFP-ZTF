import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "IFP-ZTF — Instituts de Formation Professionnelle Zacharias Tanee Fomum",
    short_name: "IFP-ZTF",
    description:
      "Instituts de formation professionnelle accrédités MINEFOP à Bertoua, Cameroun.",
    start_url: "/fr/",
    display: "standalone",
    background_color: "#0a1435",
    theme_color: "#0a1435",
    icons: [
      { src: "/images/favicon.png", sizes: "800x566", type: "image/png" },
      { src: "/images/logo.png", sizes: "800x566", type: "image/png", purpose: "maskable" },
    ],
  };
}
