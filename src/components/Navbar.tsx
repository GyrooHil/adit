import { useState } from 'react';
import { Menu, Network, Play, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#video-pembelajaran', label: 'Video' },
  { href: '#definisi', label: 'Apa itu CSG?' },
  { href: '#perbandingan', label: 'Perbandingan' },
  { href: '#lba-visualizer', label: 'Mesin LBA' },
  { href: '#kuis', label: 'Kuis' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between gap-2 md:gap-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-primary text-on-primary shrink-0">
            <Network className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-primary whitespace-nowrap shrink-0">
            Chomsky Lab
          </span>
        </a>

        <nav aria-label="Navigasi Materi" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold text-on-surface-variant hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#simulator-produksi"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:px-4 rounded bg-primary text-on-primary text-xs sm:text-sm font-bold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" aria-hidden="true" />
            <span>Buka Simulator</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface-container-high text-on-surface hover:border-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi Mobile"
          className="md:hidden border-t border-outline-variant bg-surface-container-low px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded text-sm font-bold text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#simulator-produksi"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2.5 rounded text-sm font-bold text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors duration-150"
          >
            Aturan Produksi
          </a>
        </nav>
      )}
    </header>
  );
}
