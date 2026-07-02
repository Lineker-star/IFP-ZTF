"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dictionary, Locale } from "@/lib/i18n";
import { galleryItems, GalleryCategory } from "@/data/gallery";

export default function GalleryGrid({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [category, setCategory] = useState<GalleryCategory | "all">("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (active) dialogRef.current?.focus();
  }, [active]);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            category === "all" ? "bg-navy-900 text-white" : "border border-navy-900/15 text-navy-900 hover:border-gold-400"
          }`}
        >
          {dict.gallery.categoryAll}
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              category === cat ? "bg-navy-900 text-white" : "border border-navy-900/15 text-navy-900 hover:border-gold-400"
            }`}
          >
            {dict.gallery.categories[cat]}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item, i) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => openAt(i)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: (i % 8) * 0.04 }}
            className="group relative aspect-square overflow-hidden rounded-xl text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            style={{ backgroundColor: item.gradient[0] }}
          >
            <Image
              src={item.image}
              alt={locale === "fr" ? item.titleFr : item.titleEn}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/0 to-transparent p-3 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100">
              {locale === "fr" ? item.titleFr : item.titleEn}
            </span>
          </motion.button>
        ))}
      </div>

      {active && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={locale === "fr" ? active.titleFr : active.titleEn}
          tabIndex={-1}
          onKeyDown={onKeyDown}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 outline-none"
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
          <div className="relative aspect-video w-full max-w-3xl overflow-hidden rounded-xl">
            <Image
              src={active.image}
              alt={locale === "fr" ? active.titleFr : active.titleEn}
              fill
              sizes="(min-width: 1024px) 768px, 100vw"
              className="bg-navy-950 object-contain"
              priority
            />
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 py-3 text-center text-sm font-semibold text-white">
              {locale === "fr" ? active.titleFr : active.titleEn}
            </p>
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
