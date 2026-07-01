import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { siteConfig } from "@/data/site-config";
import { blogPosts } from "@/data/blog";

export const dynamic = "force-static";

const staticPaths = [
  "",
  "about",
  "institutes",
  "institutes/sustainable-development",
  "institutes/human-sciences",
  "programs",
  "admission",
  "register",
  "contact",
  "gallery",
  "blog",
  "careers",
  "privacy-policy",
  "terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${siteConfig.domain}`;
  const entries: MetadataRoute.Sitemap = [];

  for (const path of staticPaths) {
    for (const locale of locales) {
      entries.push({
        url: `${base}/${locale}/${path}`.replace(/\/$/, "") + "/",
        lastModified: new Date(),
        alternates: {
          languages: Object.fromEntries(locales.map((l) => [l, `${base}/${l}/${path}/`])),
        },
      });
    }
  }

  for (const post of blogPosts) {
    for (const locale of locales) {
      entries.push({
        url: `${base}/${locale}/blog/${post.slug}/`,
        lastModified: new Date(post.date),
      });
    }
  }

  return entries;
}
