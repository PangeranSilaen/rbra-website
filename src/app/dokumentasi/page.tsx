import Image from "next/image";
import { galleryImages } from "@/lib/content";
import { Section, Caption } from "@/components/ui/design-system";

export default function DokumentasiPage() {
  return (
    <div className="w-full bg-cream-50 min-h-screen">
      <div className="pt-32 pb-8 px-6 md:px-12">
        <h1 className="text-editorial-h1 mb-2">Arsip Dokumentasi</h1>
        <div className="flex justify-between items-end border-b border-charcoal-900 pb-4">
          <p className="text-sm text-charcoal-500 uppercase tracking-widest">
            {galleryImages.length} Foto Tersimpan
          </p>
          <p className="text-sm text-charcoal-500">
            Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric'})}
          </p>
        </div>
      </div>

      <Section padding="small">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, idx) => (
            <div 
              key={img.id} 
              className={`relative group bg-charcoal-900 overflow-hidden ${
                idx % 5 === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-[4/3]'
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="absolute bottom-0 left-0 p-4 w-full bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm font-medium">{img.caption}</p>
                <p className="text-white/70 text-xs uppercase tracking-wider">{img.category}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
