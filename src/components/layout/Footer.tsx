import Link from "next/link";
import { siteConfig, navItems } from "@/lib/content";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Quick links - subset of nav items
  const quickLinks = navItems.slice(0, 4);

  return (
    <footer className="bg-gray-900 text-gray-300" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <section className="space-y-4" aria-labelledby="footer-about">
            <h2 id="footer-about" className="text-xl font-semibold text-white">
              {siteConfig.name}
            </h2>
            <p className="text-sm leading-relaxed">{siteConfig.description}</p>
          </section>

          {/* Location */}
          <section className="space-y-4" aria-labelledby="footer-location">
            <h3 id="footer-location" className="text-lg font-medium text-white">
              Lokasi
            </h3>
            <address className="text-sm not-italic leading-relaxed">
              <svg
                className="inline-block w-4 h-4 mr-2 -mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                aria-hidden="true"
                role="img"
              >
                <title>Ikon lokasi</title>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                />
              </svg>
              {siteConfig.location}
            </address>
          </section>

          {/* Quick Links */}
          <section className="space-y-4" aria-labelledby="footer-links">
            <h3 id="footer-links" className="text-lg font-medium text-white">
              Tautan Cepat
            </h3>
            <nav aria-label="Tautan cepat footer">
              <ul className="space-y-2">
                {quickLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm hover:text-primary-500 transition-colors py-1 min-h-[44px] flex items-center"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </section>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <p className="text-sm text-center text-gray-400">
            &copy; {currentYear} {siteConfig.name}. Hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
