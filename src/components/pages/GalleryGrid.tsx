"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dictionary, Locale } from "@/lib/i18n";
import { galleryItems, GalleryCategory } from "@/data/gallery";

export default function GalleryGrid({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [category, setCategory] = useState<GalleryCategory | "all">("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = category === "all" ? galleryItems : galleryItems.filter((g) => g.category === category);
  const categories: GalleryCategory[] = [
    "agronomy",
    "technology",
    "communication",
    "paramedical",
    "humanSciences",
    "economics",
  ];

  const openAt = (index: number) => setActiveIndex(index);
  const close = () => setActiveIndex(null);
  const prev = () => setActiveIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  const next = () => setActiveIndex((i) => (i === null ? null : (i + 1) % filtered.length));

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  const active = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            category === "all" ? "bg-navy-900 text-white" : "border border-navy-900/15 text-navy-900"
          }`}
        >
          {dict.gallery.categoryAll}
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              category === cat ? "bg-navy-900 text-white" : "border border-navy-900/15 text-navy-900"
            }`}
          >
            {dict.gallery.categories[cat]}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openAt(i)}
            className="group relative aspect-square overflow-hidden rounded-xl text-left"
            style={{ background: `linear-gradient(135deg, ${item.gradient[0]}, ${item.gradient[1]})` }}
          >
            <span className="absolute inset-0 flex items-end bg-black/0 p-3 text-xs font-semibold text-white opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100">
              {locale === "fr" ? item.titleFr : item.titleEn}
            </span>
          </button>
        ))}
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          onKeyDown={onKeyDown}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            onClick={close}
            aria-label={dict.common.close}
            className="absolute right-5 top-5 text-white/80 hover:text-gold-400"
          >
            <X size={28} />
          </button>
          <button
            type="button"
            onClick={prev}
            aria-label={dict.common.previous}
            className="absolute left-4 text-white/80 hover:text-gold-400"
          >
            <ChevronLeft size={32} />
          </button>
          <div
            className="flex aspect-video w-full max-w-3xl items-center justify-center rounded-xl text-center text-lg font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${active.gradient[0]}, ${active.gradient[1]})` }}
          >
            {locale === "fr" ? active.titleFr : active.titleEn}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label={dict.common.next}
            className="absolute right-16 text-white/80 hover:text-gold-400"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      )}
    </div>
  );
}
