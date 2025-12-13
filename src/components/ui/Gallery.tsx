"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "./Lightbox";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

interface GalleryProps {
  images: GalleryImage[];
  columns?: 2 | 3 | 4;
}

const columnStyles: Record<2 | 3 | 4, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4",
};

export default function Gallery({ images, columns = 4 }: GalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleImageClick = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    setLightboxOpen(false);
  };

  if (images.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        Belum ada foto yang tersedia.
      </p>
    );
  }

  return (
    <>
      <div
        className={`grid ${columnStyles[columns]} gap-4`}
        role="list"
        aria-label="Galeri foto"
      >
        {images.map((image, index) => (
          <div key={image.id} role="listitem">
            <button
              onClick={() => handleImageClick(index)}
              className="relative aspect-square overflow-hidden rounded-lg group focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 w-full min-h-[44px]"
              aria-label={`Lihat foto: ${image.alt}${
                image.caption ? ` - ${image.caption}` : ""
              }`}
              type="button"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                loading="lazy"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
              />
              {image.caption && (
                <div
                  className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                >
                  <p className="text-white text-sm">{image.caption}</p>
                </div>
              )}
            </button>
          </div>
        ))}
      </div>

      <Lightbox
        images={images}
        initialIndex={selectedIndex}
        isOpen={lightboxOpen}
        onClose={handleCloseLightbox}
      />
    </>
  );
}
