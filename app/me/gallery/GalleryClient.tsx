"use client";

import Image from "next/image";
import { useLang } from "@/app/_components/Providers";
import { t, tr } from "@/app/_data/i18n";

const galleryImages = [
  { src: "/images/gallery/gallery1.jpg", alt: "Coding session 1" },
  { src: "/images/gallery/gallery2.jpg", alt: "Coding session 2" },
  { src: "/images/gallery/gallery3.jpg", alt: "Coding session 3" },
  { src: "/images/gallery/gallery4.jpg", alt: "Coding session 4" },
  { src: "/images/gallery/gallery5.jpg", alt: "Coding session 5" },
  { src: "/images/gallery/gallery6.jpg", alt: "Coding session 6" },
];

export default function GalleryClient() {
  const { lang } = useLang();

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold font-heading mb-2">{tr(t.gallery.title, lang)}</h1>
      <p className="text-slate-500 mb-8">{tr(t.gallery.subtitle, lang)}</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryImages.map((img) => (
          <div key={img.src} className="relative aspect-[3/2] rounded-xl overflow-hidden shadow-sm">
            <Image src={img.src} alt={img.alt} fill className="object-cover hover:scale-105 transition-transform duration-300" />
          </div>
        ))}
      </div>
    </div>
  );
}
