import React from 'react';
import { FolderOpen, Play, Star, ZoomIn } from 'lucide-react';
import { CATALOG_MOVIES, PROOF_ITEMS, type CatalogMovie, type ProofItem } from '../data/movies';
import { MoviePosterArt } from './MoviePosterArt';

interface PreviewAndProofSectionProps {
  onOpenVideoPreview: (movie?: CatalogMovie) => void;
  onOpenProof: (proof: ProofItem) => void;
}

export const PreviewAndProofSection: React.FC<PreviewAndProofSectionProps> = ({
  onOpenVideoPreview,
  onOpenProof,
}) => {
  const highlightReels = [
    CATALOG_MOVIES[0], // Agak Laen
    CATALOG_MOVIES[2], // Spider-Man: Brand New Day
    CATALOG_MOVIES[3], // Sekawan Limo 2
    CATALOG_MOVIES[4], // The Odyssey
  ];

  return (
    <section id="preview" className="py-16 sm:py-20 bg-[#060913]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-semibold tracking-wider text-amber-400 mb-2">
              Preview Kualitas &amp; Tampilan
            </p>
            <h2 className="font-display headline-balance text-3xl sm:text-5xl text-white tracking-tight">
              Cuplikan Kualitas Full HD 1080p
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Klik tombol putar untuk melihat simulasi tampilan pemutar dan susunan folder Google Drive film Indonesia &amp; luar negeri.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenVideoPreview(CATALOG_MOVIES[0])}
            className="group relative w-full max-w-4xl mx-auto block rounded-2xl overflow-hidden border border-slate-700 hover:border-amber-400 bg-[#0B1120] text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <div className="relative aspect-video bg-[#080D1A] flex items-center justify-center overflow-hidden">
              <img
                src={CATALOG_MOVIES[7].imageUrl}
                alt="Preview Kualitas Full HD Google Drive"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-300"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#060913]/95 via-[#060913]/45 to-[#060913]/40"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col items-center text-center px-6">
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-400 group-hover:bg-amber-300 text-slate-950 flex items-center justify-center transition-transform duration-150 group-hover:scale-105 mb-4">
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
                </span>
                <p className="font-display text-2xl sm:text-3xl text-white tracking-wide">
                  Lihat Demo Folder &amp; Player Google Drive
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
                  Folder Film Indonesia &amp; Box Office 2026 · Resolusi 1080p · Sub Indo Jernih
                </p>
              </div>

              <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <FolderOpen className="w-4 h-4 text-amber-400" />
                  500++ File MP4 &amp; MKV Siap Putar
                </span>
                <span className="font-mono text-amber-400 font-semibold">1080p FULL HD</span>
              </div>
            </div>
          </button>
        </div>

        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-amber-400 mb-1">
                Sorotan Film Populer
              </p>
              <h3 className="font-display text-2xl sm:text-4xl text-white tracking-tight">
                Cuplikan Pilihan Penonton
              </h3>
            </div>
            <p className="text-xs text-slate-400">Klik poster untuk membuka pratinjau kualitas</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {highlightReels.map((movie) => (
              <button
                key={movie.id}
                type="button"
                onClick={() => onOpenVideoPreview(movie)}
                className="group relative aspect-[9/16] rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-400 bg-[#0B1120] text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-amber-400"
              >
                <MoviePosterArt movie={movie} compact />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-amber-400/95 group-hover:bg-amber-300 text-slate-950 flex items-center justify-center transition-transform duration-150 group-hover:scale-105">
                    <Play className="w-5 h-5 ml-0.5 fill-current" />
                  </span>
                </div>
                <div className="absolute bottom-3.5 left-3.5 right-3.5">
                  <p className="text-[11px] font-mono text-amber-300">
                    {movie.origin === 'indonesia' ? 'Indonesia' : 'Luar Negeri'} · {movie.resolution}
                  </p>
                  <p className="text-white font-bold text-xs sm:text-sm mt-0.5 line-clamp-1">
                    {movie.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-semibold tracking-wider text-amber-400 mb-2">
              Terpercaya &amp; Amanah
            </p>
            <h3 className="font-display headline-balance text-3xl sm:text-5xl text-white tracking-tight">
              Bukti Penilaian Toko &amp; Testimoni Nyata
            </h3>
            <p className="text-slate-400 text-sm mt-2">
              Klik kartu bukti di bawah untuk memperbesar rincian ulasan pembeli dan susunan folder.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PROOF_ITEMS.map((proof) => (
              <button
                key={proof.id}
                type="button"
                onClick={() => onOpenProof(proof)}
                className="group rounded-2xl bg-[#0B1120] border border-slate-800 hover:border-amber-400/60 p-5 text-left flex flex-col justify-between transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-amber-400"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-amber-400 font-semibold mb-3">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="font-mono tabular-nums">{proof.metric}</span>
                    </span>
                    <ZoomIn className="w-4 h-4 text-slate-400 group-hover:text-amber-400 transition-colors" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2">{proof.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{proof.quote}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400">
                  <p className="font-semibold text-slate-200">{proof.customer}</p>
                  <p className="mt-0.5">{proof.source}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
