import Image from "next/image";
import Link from "next/link";
import { siteConfig, heroContent, featureHighlights } from "@/lib/content";
import { Section, EditorialText, AsymmetricGrid, Caption } from "@/components/ui/design-system";

export default function Home() {
  return (
    <div className="w-full">
      {/* 1. HERO: Asymmetric split, not centered overlay */}
      <section className="min-h-[90vh] grid grid-cols-1 lg:grid-cols-12 relative border-b border-charcoal-900/10">
        {/* Text Side */}
        <div className="lg:col-span-5 flex flex-col justify-end p-8 md:p-12 lg:p-16 bg-cream-50 order-2 lg:order-1">
          <div className="mb-12 lg:mb-24">
            <Caption>Balikpapan, Indonesia</Caption>
            <h1 className="text-editorial-h1 leading-[0.9] tracking-tight mb-8">
              Ruang untuk <br/>
              <span className="italic font-light">tumbuh</span> & <br/>
              bermain.
            </h1>
            <EditorialText className="mb-8 text-lg md:text-xl max-w-md">
              Sebuah ruang publik fisik di tengah kota, didedikasikan untuk hak dasar anak-anak: belajar, bersosialisasi, dan berimajinasi dengan aman.
            </EditorialText>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/tentang" 
                className="inline-block border-b-2 border-green-900 pb-1 text-green-900 font-medium hover:opacity-70 transition-opacity"
              >
                Tentang Kami
              </Link>
              <Link 
                href="/jadwal" 
                className="inline-block border-b-2 border-transparent pb-1 text-charcoal-500 hover:text-green-900 transition-colors"
              >
                Lihat Jadwal →
              </Link>
            </div>
          </div>
        </div>

        {/* Image Side */}
        <div className="lg:col-span-7 h-[50vh] lg:h-auto relative bg-green-900 overflow-hidden order-1 lg:order-2">
          <Image
            src={heroContent.backgroundImage}
            alt="Anak-anak bermain di RBRA Taman Bekapai"
            fill
            className="object-cover object-center opacity-90"
            priority
          />
        </div>
      </section>

      {/* 2. INTRODUCTION: Minimalist Editorial */}
      <Section padding="large" className="bg-cream-100">
        <AsymmetricGrid>
          <div className="md:col-span-8 md:col-start-3 lg:col-span-6 lg:col-start-4 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-heading mb-8 relative">
              <span className="absolute -left-12 top-0 text-6xl text-green-900/10 font-serif hidden md:block">“</span>
              Bukan sekadar taman, ini adalah laboratorium sosial kecil untuk masa depan kota.
            </h2>
            <EditorialText className="text-charcoal-500">
              RBRA Taman Bekapai adalah inisiatif nyata pemerintah kota Balikpapan. Di sini, gadget ditinggalkan sejenak. Anak-anak kembali menyentuh buku, berinteraksi dengan teman sebaya, dan belajar dari lingkungan sekitar.
            </EditorialText>
          </div>
        </AsymmetricGrid>
      </Section>

      {/* 3. HIGHLIGHTS: Broken Grid (No Cards) */}
      <Section padding="medium">
        <div className="flex flex-col gap-24">
          
          {/* Item 1 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 relative aspect-[4/5] md:aspect-[3/4]">
              <Image 
                src="https://images.unsplash.com/photo-1577896335477-2858506f48db?q=80&w=2098&auto=format&fit=crop"
                alt="Fasilitas Belajar"
                fill
                className="object-cover"
              />
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <Caption>Fasilitas</Caption>
              <h3 className="text-4xl font-heading mb-6">Ruang yang Aman</h3>
              <EditorialText className="mb-6">
                Kami menyediakan area indoor yang sejuk untuk membaca dan area outdoor yang aman untuk aktivitas fisik. Setiap sudut dirancang dengan mempertimbangkan perspektif dan keamanan anak.
              </EditorialText>
              <Link href="/fasilitas" className="text-sm underline underline-offset-4 decoration-green-900/30 hover:decoration-green-900 transition-all">
                Lihat Fasilitas
              </Link>
            </div>
          </div>

          {/* Item 2 - Reversed */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 md:order-1 order-2">
              <Caption>Aktivitas</Caption>
              <h3 className="text-4xl font-heading mb-6">Edu-Kreatif</h3>
              <EditorialText className="mb-6">
                Dari kelas mendongeng, kerajinan tangan dari barang bekas, hingga pengenalan budaya lokal. Jadwal kami padat dengan kegiatan yang menstimulasi motorik dan kognitif.
              </EditorialText>
              <Link href="/kegiatan" className="text-sm underline underline-offset-4 decoration-green-900/30 hover:decoration-green-900 transition-all">
                Lihat Kegiatan
              </Link>
            </div>
            <div className="md:col-span-5 md:col-start-8 md:order-2 order-1 relative aspect-[4/3]">
              <Image 
                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2070&auto=format&fit=crop"
                alt="Kegiatan Kreatif"
                fill
                className="object-cover"
              />
            </div>
          </div>

        </div>
      </Section>

      {/* 4. CTA / Footer Lead-in */}
      <Section className="bg-green-900 text-cream-50" padding="large">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-6xl font-heading mb-8">Datang dan bermain.</h2>
          <p className="text-lg md:text-xl text-cream-200 mb-8 max-w-sm">
            Terbuka untuk umum setiap hari. Program pendampingan khusus tersedia di akhir pekan.
          </p>
          <Link 
            href="/jadwal" 
            className="inline-flex items-center justify-center px-8 py-4 bg-cream-50 text-green-900 font-medium hover:bg-cream-200 transition-colors"
          >
            Cek Jadwal Minggu Ini
          </Link>
        </div>
      </Section>
    </div>
  );
}
