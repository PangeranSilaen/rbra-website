import Image from "next/image";
import Button from "@/components/ui/Button";

interface HeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  backgroundImageAlt?: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function Hero({
  title,
  subtitle,
  backgroundImage,
  backgroundImageAlt = "Latar belakang hero section",
  ctaText,
  ctaHref,
}: HeroProps) {
  return (
    <section
      className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center"
      aria-labelledby="hero-title"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src={backgroundImage}
          alt={backgroundImageAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1
          id="hero-title"
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
        >
          {title}
        </h1>
        <p className="text-lg sm:text-xl text-gray-100 mb-8 leading-relaxed">
          {subtitle}
        </p>
        {ctaText && ctaHref && (
          <Button href={ctaHref} variant="primary" size="lg">
            {ctaText}
          </Button>
        )}
      </div>
    </section>
  );
}
