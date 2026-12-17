import React, { useMemo, useState } from 'react';
import { Check, Film, Info, MessageCircle, Plus, Search, X } from 'lucide-react';
import {
  CATALOG_MOVIES,
  CATEGORY_FILTERS,
  type CatalogMovie,
  type MovieCategory,
  buildOrderMessage,
  buildWhatsAppUrl,
} from '../data/movies';
import { MoviePosterArt } from './MoviePosterArt';

interface CatalogSectionProps {
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onClearSelection: () => void;
  onOpenMovieDetail: (movie: CatalogMovie) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  selectedIds,
  onToggleSelect,
  onClearSelection,
  onOpenMovieDetail,
}) => {
  const [activeCategory, setActiveCategory] = useState<MovieCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMovies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_MOVIES.filter((movie) => {
      const matchesCategory =
        activeCategory === 'all' ||
        (activeCategory === 'indonesia' && movie.origin === 'indonesia') ||
        (activeCategory === 'luar' && movie.origin === 'luar') ||
        (activeCategory === 'terbaru' && Boolean(movie.isNewRelease)) ||
        movie.genreCategory === activeCategory;

      const matchesSearch =
        q === '' ||
        movie.title.toLowerCase().includes(q) ||
        movie.director.toLowerCase().includes(q) ||
        movie.cast.toLowerCase().includes(q) ||
        movie.genreLabel.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const selectedMovies = useMemo(
    () => CATALOG_MOVIES.filter((m) => selectedIds.includes(m.id)),
    [selectedIds]
  );

  const selectedTitles = selectedMovies.map((m) => `${m.title} (${m.year})`);

  return (
    <section id="katalog" className="py-16 sm:py-20 bg-[#090E1B] border-y border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-wider text-amber-400 mb-2">
              Koleksi Indonesia &amp; Box Office Dunia
            </p>
            <h2 className="font-display headline-balance text-3xl sm:text-5xl text-white tracking-tight">
              Katalog Film Pilihan
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              Filter antara Film Indonesia maupun Film Luar Negeri, lalu tandai judul yang ingin kamu tonton untuk dikirim langsung ke WhatsApp admin.
            </p>
          </div>

          <div className="relative w-full md:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul, aktor, sutradara..."
              aria-label="Cari film"
              className="w-full bg-[#060913] border border-slate-700 focus:border-amber-400 rounded-xl pl-10 pr-9 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#060913] border border-slate-800 rounded-xl w-fit mb-8">
          {CATEGORY_FILTERS.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {selectedMovies.length > 0 && (
          <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-[#0D1629] border border-amber-400/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-white">
                {selectedMovies.length} Film Dipilih
              </p>
              <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                {selectedTitles.join(' · ')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onClearSelection}
                className="px-4 py-2.5 rounded-xl border border-slate-700 hover:border-slate-500 text-xs font-semibold text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Reset Pilihan
              </button>
              <a
                href="#paket"
                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              >
                Lanjut Pilih Paket
              </a>
              <a
                href={buildWhatsAppUrl(buildOrderMessage(undefined, selectedTitles))}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Kirim Daftar ke WA</span>
              </a>
            </div>
          </div>
        )}

        {filteredMovies.length === 0 ? (
          <div className="py-14 px-6 text-center rounded-2xl bg-[#060913] border border-slate-800">
            <Film className="w-10 h-10 text-amber-400/60 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white">Judul belum tampil di halaman preview</h3>
            <p className="text-sm text-slate-400 mt-1 max-w-md mx-auto">
              Koleksi lengkap kami berisi 500++ film Indonesia dan luar negeri Sub Indo. Kamu bisa langsung request judul ke Admin via WhatsApp.
            </p>
            <a
              href={buildWhatsAppUrl(
                `Halo Admin GDRIVEFILM, saya mau tanya apakah film "${searchQuery || 'favorit saya'}" tersedia di Google Drive?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-5 py-3 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanyakan Judul via WhatsApp</span>
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredMovies.map((movie) => {
              const isSelected = selectedIds.includes(movie.id);
              return (
                <article
                  key={movie.id}
                  className={`group rounded-2xl overflow-hidden bg-[#060913] border transition-colors duration-150 flex flex-col ${
                    isSelected
                      ? 'border-amber-400'
                      : 'border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenMovieDetail(movie)}
                    className="relative aspect-[3/4] w-full text-left overflow-hidden focus-visible:outline-2 focus-visible:outline-amber-400"
                    aria-label={`Lihat detail ${movie.title}`}
                  >
                    <MoviePosterArt movie={movie} />
                  </button>

                  <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-white leading-snug line-clamp-2">
                        {movie.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-400">
                        {movie.genreLabel} · {movie.year} · {movie.resolution}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => onToggleSelect(movie.id)}
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors duration-150 whitespace-nowrap ${
                          isSelected
                            ? 'bg-amber-400 text-slate-950'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-100'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Dipilih</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Pilih Film</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenMovieDetail(movie)}
                        aria-label={`Detail ${movie.title}`}
                        className="p-2 rounded-lg border border-slate-700 hover:border-amber-400/60 text-slate-300 hover:text-amber-300 transition-colors shrink-0"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-12 rounded-2xl bg-[#0B1120] border border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Masih Ada 500++ Judul Film Indonesia &amp; Luar Negeri Lainnya
            </h3>
            <p className="text-slate-300 text-sm mt-1.5 max-w-2xl">
              Termasuk Box Office Hollywood 2026, Film Lokal Terlaris, West Series, Anime, hingga Drakor Sub Indo. Tidak menemukan judul incaranmu? Kamu bebas request langsung ke admin.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              'Halo Admin GDRIVEFILM, saya mau lihat daftar lengkap 500++ Film Indonesia & Luar Negeri dan request judul tertentu.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm px-5 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Request Judul ke Admin</span>
          </a>
        </div>
      </div>
    </section>
  );
};
