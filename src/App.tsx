/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { BenefitsSection } from './components/BenefitsSection';
import { CatalogSection } from './components/CatalogSection';
import { HeroSection } from './components/HeroSection';
import { MovieDetailModal, ProofLightboxModal, VideoPreviewModal } from './components/Modals';
import { PreviewAndProofSection } from './components/PreviewAndProofSection';
import { PricingAndFaqSection } from './components/PricingAndFaqSection';
import {
  CATALOG_MOVIES,
  type CatalogMovie,
  type ProofItem,
  SHOPEE_OFFICIAL_URL,
  buildOrderMessage,
  buildWhatsAppUrl,
} from './data/movies';

const STORAGE_KEY = 'gdrivefilm_selected_catalog_ids';

export default function App() {
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [detailMovie, setDetailMovie] = useState<CatalogMovie | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewMovie, setPreviewMovie] = useState<CatalogMovie | null>(null);
  const [activeProof, setActiveProof] = useState<ProofItem | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds));
    } catch {
      // Ignore storage write errors
    }
  }, [selectedIds]);

  const anyModalOpen = Boolean(detailMovie || previewOpen || activeProof);
  useEffect(() => {
    document.body.style.overflow = anyModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyModalOpen]);

  const selectedTitles = useMemo(
    () =>
      CATALOG_MOVIES.filter((m) => selectedIds.includes(m.id)).map(
        (m) => `${m.title} (${m.year})`
      ),
    [selectedIds]
  );

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleClearSelection = () => {
    setSelectedIds([]);
  };

  const handleOpenVideoPreview = (movie?: CatalogMovie) => {
    setPreviewMovie(movie ?? CATALOG_MOVIES[0]);
    setPreviewOpen(true);
  };

  const globalWaUrl = buildWhatsAppUrl(buildOrderMessage(undefined, selectedTitles));

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 pb-20 md:pb-0">
      <div className="bg-amber-400 text-slate-950 text-xs font-bold py-2 px-4 text-center">
        Order via WhatsApp lebih murah (bebas biaya admin Shopee) · Garansi penuh akses Google Drive
      </div>

      <header className="sticky top-0 z-40 bg-[#060913]/95 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          <a
            href="#"
            className="font-display text-2xl sm:text-3xl tracking-wider text-white whitespace-nowrap shrink-0"
          >
            GDRIVE<span className="text-amber-400">FILM</span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            <a
              href="#keunggulan"
              className="hover:text-amber-400 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Keunggulan
            </a>
            <a
              href="#katalog"
              className="hover:text-amber-400 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Katalog
            </a>
            <a
              href="#preview"
              className="hover:text-amber-400 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Preview
            </a>
            <a
              href="#paket"
              className="hover:text-amber-400 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Harga
            </a>
            <a
              href="#faq"
              className="hover:text-amber-400 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          <a
            href="#paket"
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Pilih Paket
          </a>
        </div>
      </header>

      <main>
        <HeroSection selectedTitles={selectedTitles} />
        <BenefitsSection />
        <CatalogSection
          selectedIds={selectedIds}
          onToggleSelect={handleToggleSelect}
          onClearSelection={handleClearSelection}
          onOpenMovieDetail={setDetailMovie}
        />
        <PreviewAndProofSection
          onOpenVideoPreview={handleOpenVideoPreview}
          onOpenProof={setActiveProof}
        />
        <PricingAndFaqSection selectedTitles={selectedTitles} />
      </main>

      <footer className="bg-[#0B1120] border-t border-slate-800 py-10 px-4 text-center">
        <div className="max-w-6xl mx-auto">
          <div className="font-display text-3xl tracking-wider text-white mb-2">
            GDRIVE<span className="text-amber-400">FILM</span>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto mb-5">
            Platform akses 500++ film Indonesia &amp; Box Office luar negeri Full HD via Google Drive. Aman, praktis, dan bergaransi penuh.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-300 mb-6">
            <a
              href={globalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp +62 851-3947-2830</span>
            </a>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <a
              href={SHOPEE_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-orange-400" />
              <span>Shopee Official</span>
            </a>
          </div>
          <p className="text-[11px] text-slate-500">
            &copy; 2026 GDRIVEFILM. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </footer>

      <a
        href={globalWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Admin via WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm px-5 py-3.5 rounded-full shadow-xl transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        <span>
          {selectedTitles.length > 0
            ? `Kirim ${selectedTitles.length} Film ke WA`
            : 'Order via WA (Lebih Murah)'}
        </span>
      </a>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#060913]/95 backdrop-blur-md border-t border-slate-800 px-3 py-2">
        <div className="grid grid-cols-5 gap-2">
          <a
            href={globalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-3 bg-emerald-500 active:bg-emerald-400 text-slate-950 font-bold text-xs py-2.5 rounded-lg flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>
              {selectedTitles.length > 0
                ? `Kirim ${selectedTitles.length} Film (WA)`
                : 'Order WA (Lebih Murah)'}
            </span>
          </a>
          <a
            href={SHOPEE_OFFICIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 bg-slate-800 active:bg-slate-700 border border-slate-700 text-white font-semibold text-xs py-2.5 rounded-lg flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4 text-orange-400" />
            <span>Shopee</span>
          </a>
        </div>
      </div>

      <MovieDetailModal
        movie={detailMovie}
        isSelected={detailMovie ? selectedIds.includes(detailMovie.id) : false}
        onToggleSelect={handleToggleSelect}
        onClose={() => setDetailMovie(null)}
      />

      <VideoPreviewModal
        movie={previewMovie}
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />

      <ProofLightboxModal proof={activeProof} onClose={() => setActiveProof(null)} />
    </div>
  );
}
