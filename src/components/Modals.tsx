import React, { useEffect, useState } from 'react';
import { Check, FolderOpen, MessageCircle, Play, Plus, Star, X } from 'lucide-react';
import {
  type CatalogMovie,
  type ProofItem,
  buildOrderMessage,
  buildWhatsAppUrl,
} from '../data/movies';
import { MoviePosterArt } from './MoviePosterArt';

interface MovieDetailModalProps {
  movie: CatalogMovie | null;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onClose: () => void;
}

export const MovieDetailModal: React.FC<MovieDetailModalProps> = ({
  movie,
  isSelected,
  onToggleSelect,
  onClose,
}) => {
  useEffect(() => {
    if (!movie) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [movie, onClose]);

  if (!movie) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 flex items-center justify-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="movie-modal-title"
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#0B1120] border border-slate-700 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid sm:grid-cols-12">
          <div className="sm:col-span-5 aspect-[3/4] sm:aspect-auto min-h-[260px]">
            <MoviePosterArt movie={movie} />
          </div>

          <div className="sm:col-span-7 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-mono text-amber-400">
                    {movie.genreLabel} · {movie.year} · {movie.resolution}
                  </p>
                  <h3 id="movie-modal-title" className="text-xl font-bold text-white mt-1">
                    {movie.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup detail film"
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-4 text-sm text-slate-300 leading-relaxed">{movie.synopsis}</p>

              <dl className="mt-5 space-y-2 text-xs text-slate-300 border-t border-slate-800 pt-4">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Sutradara</dt>
                  <dd className="font-medium text-white text-right">{movie.director}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Pemeran</dt>
                  <dd className="font-medium text-white text-right">{movie.cast}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Durasi &amp; Subtitle</dt>
                  <dd className="font-medium text-white text-right">
                    {movie.duration} · {movie.origin === 'indonesia' ? 'Audio Indonesia' : 'Sub Indo'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => onToggleSelect(movie.id)}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}
              >
                {isSelected ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Sudah Dipilih</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Pilih Film Ini</span>
                  </>
                )}
              </button>

              <a
                href={buildWhatsAppUrl(buildOrderMessage(undefined, [`${movie.title} (${movie.year})`]))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order via WA</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface VideoPreviewModalProps {
  movie: CatalogMovie | null;
  isOpen: boolean;
  onClose: () => void;
}

export const VideoPreviewModal: React.FC<VideoPreviewModalProps> = ({
  movie,
  isOpen,
  onClose,
}) => {
  const [selectedQuality, setSelectedQuality] = useState<'1080p' | '720p'>('1080p');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeTitle = movie?.title || 'Agak Laen & Spider-Man: Brand New Day';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm p-4 flex items-center justify-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-preview-title"
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-[#0B1120] border border-slate-700 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800">
          <div className="flex items-center gap-2 text-sm font-bold text-white truncate">
            <Play className="w-4 h-4 text-amber-400 fill-current shrink-0" />
            <span id="video-preview-title" className="truncate">
              Simulasi Google Drive Player — {activeTitle}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup preview"
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="rounded-xl bg-[#060913] border border-slate-800 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800 text-xs text-slate-400">
              <span className="inline-flex items-center gap-2 font-mono text-slate-200">
                <FolderOpen className="w-4 h-4 text-amber-400" />
                My Drive / GDRIVEFILM / Box Office 2024–2026 /
              </span>
              <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg">
                {(['1080p', '720p'] as const).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setSelectedQuality(q)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono font-semibold transition-colors ${
                      selectedQuality === q
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid sm:grid-cols-2 gap-3 text-xs">
              {[
                `${activeTitle}.${selectedQuality}.WEB-DL.mp4`,
                'Spider-Man Brand New Day (2026).1080p.SubIndo.mp4',
                'Sekawan Limo 2 Gunung Klawih (2026).1080p.mp4',
                'The Odyssey (2026).1080p.SubIndo.mp4',
              ].map((fileName, idx) => (
                <div
                  key={fileName}
                  className={`p-3 rounded-lg border flex items-center justify-between gap-2 ${
                    idx === 0
                      ? 'bg-amber-400/10 border-amber-400/40 text-white'
                      : 'bg-[#0B1120] border-slate-800 text-slate-300'
                  }`}
                >
                  <span className="truncate font-mono text-[11px]">{fileName}</span>
                  <span className="font-mono text-[10px] text-amber-400 shrink-0">MP4</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-300 text-center sm:text-left">
              Ingin melihat contoh cuplikan video asli langsung di Google Drive sebelum membeli paket?
            </p>
            <a
              href={buildWhatsAppUrl(
                `Halo Admin GDRIVEFILM, boleh minta link demo video kualitas ${selectedQuality} untuk film ${activeTitle}?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-5 py-3 rounded-xl inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Minta Link Demo via WA</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProofLightboxModalProps {
  proof: ProofItem | null;
  onClose: () => void;
}

export const ProofLightboxModal: React.FC<ProofLightboxModalProps> = ({ proof, onClose }) => {
  useEffect(() => {
    if (!proof) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [proof, onClose]);

  if (!proof) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm p-4 flex items-center justify-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="proof-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#0B1120] border border-amber-400/50 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-xs font-mono text-amber-400 inline-flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{proof.metric}</span>
            </p>
            <h3 id="proof-modal-title" className="text-lg font-bold text-white mt-1">
              {proof.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup bukti testimoni"
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <blockquote className="p-4 rounded-xl bg-[#060913] border border-slate-800 text-sm text-slate-200 leading-relaxed mb-4">
          {proof.quote}
        </blockquote>

        <ul className="space-y-2 text-xs text-slate-300 mb-5">
          {proof.detailLines.map((line) => (
            <li key={line} className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span className="font-semibold text-slate-200">{proof.customer}</span>
          <span>{proof.source}</span>
        </div>
      </div>
    </div>
  );
};
