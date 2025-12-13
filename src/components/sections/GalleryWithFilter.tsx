"use client";

import { useState } from "react";
import Gallery from "@/components/ui/Gallery";
import { GalleryImage } from "@/lib/content";

interface Category {
  id: string;
  label: string;
}

interface GalleryWithFilterProps {
  images: GalleryImage[];
  categories: Category[];
}

export default function GalleryWithFilter({
  images,
  categories,
}: GalleryWithFilterProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  // Filter images based on selected category
  const filteredImages =
    activeCategory === "all"
      ? images
      : images.filter((img) => img.category === activeCategory);

  return (
    <>
      {/* Category Filter */}
      <nav aria-label="Filter kategori galeri" className="mb-8">
        <ul className="flex flex-wrap justify-center gap-2" role="tablist">
          {categories.map((category) => (
            <li key={category.id} role="presentation">
              <button
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors min-h-[44px] ${
                  activeCategory === category.id
                    ? "bg-primary-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                role="tab"
                aria-selected={activeCategory === category.id}
                aria-controls="gallery-panel"
                type="button"
              >
                {category.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Gallery with Lightbox integration */}
      <div
        id="gallery-panel"
        role="tabpanel"
        aria-label={`Galeri foto kategori ${
          categories.find((c) => c.id === activeCategory)?.label || "Semua"
        }`}
      >
        {filteredImages.length > 0 ? (
          <Gallery images={filteredImages} columns={4} />
        ) : (
          <p className="text-gray-500 text-center py-8" role="status">
            Belum ada foto untuk kategori ini.
          </p>
        )}
      </div>
    </>
  );
}
