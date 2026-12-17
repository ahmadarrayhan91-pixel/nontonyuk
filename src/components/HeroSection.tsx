import React from 'react';
import { ArrowDown, Check, MessageCircle, ShieldCheck } from 'lucide-react';
import { CATALOG_MOVIES, buildOrderMessage, buildWhatsAppUrl } from '../data/movies';
import { MoviePosterArt } from './MoviePosterArt';

interface HeroSectionProps {
  selectedTitles: string[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ selectedTitles }) => {
  const featuredMovies = [
    CATALOG_MOVIES[0], // Agak Laen (Indonesia)
    CATALOG_MOVIES[2], // Spider-Man: Brand New Day (Luar Negeri)
    CATALOG_MOVIES[3], // Sekawan Limo 2 (Indonesia)
    CATALOG_MOVIES[4], // The Odyssey (Luar Negeri)
  ];

  const waOrderUrl = buildWhatsAppUrl(buildOrderMessage(undefined, selectedTitles));

  return (
    <section className="relative overflow-hidden border-b border-slate-800/80 bg-[radial-gradient(circle_at_15%_15%,rgba(245,158,11,0.12)_0%,transparent_45%),radial-gradient(circle_at_85%_10%,rgba(30,58,138,0.28)_0%,transparent_50%),linear-gradient(180deg,#0B1120_0%,#060913_100%)] py-12 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            <p className="text-xs font-medium tracking-wide text-amber-400 mb-4">
              Akses Resmi Google Drive · Film Indonesia &amp; Box Office Luar Negeri
            </p>

            <h1 className="font-display headline-balance text-white tracking-tight leading-[1.03] text-[clamp(2.35rem,4.5vw,3.9rem)] mb-5">
              Nonton &amp; Download <span className="text-amber-400">500++ Film Full HD</span> Sub Indo Tanpa Batas
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-6">
              Koleksi lengkap film Indonesia terlaris hingga Box Office luar negeri kualitas jernih 720p–1080p Sub Indo. Sekali bayar, langsung putar sepuasnya di{' '}
              <strong className="text-white font-semibold">Android, iPhone, Laptop, dan Smart TV</strong>.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300 mb-8">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                Garansi Akses Penuh
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                Tanpa Iklan Pop-up
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                Bebas Pilih &amp; Request Judul
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <a
                href={waOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl inline-flex items-center justify-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Order via WhatsApp (Lebih Murah)</span>
              </a>

              <a
                href="#katalog"
                className="border border-slate-700 hover:border-amber-400/60 bg-slate-900/70 hover:bg-slate-800 text-slate-100 font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Pilih Film Favoritmu</span>
                <ArrowDown className="w-4 h-4 text-amber-400" />
              </a>
            </div>

            <p className="mt-4 text-xs text-slate-400 inline-flex items-center justify-center lg:justify-start gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Bebas biaya admin marketplace · Proses aktivasi 1–5 menit setelah konfirmasi</span>
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 p-3.5 bg-[#0B1120] border border-slate-800 rounded-2xl">
              {featuredMovies.map((movie, index) => (
                <a
                  key={movie.id}
                  href="#katalog"
                  className={`group relative rounded-xl overflow-hidden aspect-[3/4] border border-slate-800 hover:border-amber-400/60 transition-colors duration-150 ${
                    index === 1 ? 'mt-4' : index === 2 ? '-mt-4' : ''
                  }`}
                >
                  <MoviePosterArt movie={movie} compact />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                    <p className="text-[11px] font-semibold text-white line-clamp-1">{movie.title}</p>
                    <p className="text-[10px] text-amber-300 font-mono">
                      {movie.year} · {movie.resolution}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between px-2 text-xs text-slate-400">
              <span>1.200+ Penonton Aktif</span>
              <span className="font-mono tabular-nums text-amber-400 font-semibold">
                Rating 4.95 / 5.0
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
