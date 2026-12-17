import React, { useState } from 'react';
import { Film } from 'lucide-react';
import type { CatalogMovie } from '../data/movies';

interface MoviePosterArtProps {
  movie: CatalogMovie;
  className?: string;
  compact?: boolean;
}

export const MoviePosterArt: React.FC<MoviePosterArtProps> = ({
  movie,
  className = '',
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);

  if (movie.imageUrl && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-slate-950 ${className}`}>
        <img
          src={movie.imageUrl}
          alt={`Cover film ${movie.title}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-[#060913]/15"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex flex-col justify-between p-4 select-none ${className}`}
      style={{
        background: `radial-gradient(circle at 80% 15%, ${movie.posterTone.accent}26 0%, transparent 50%), linear-gradient(160deg, ${movie.posterTone.bgFrom} 0%, ${movie.posterTone.bgTo} 100%)`,
      }}
    >
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-wider text-slate-300/80">
        <span>{movie.year}</span>
        <span>{movie.resolution}</span>
      </div>

      <div className="relative z-10 my-auto py-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center mb-3 border border-white/10 bg-white/5"
          style={{ color: movie.posterTone.accent }}
        >
          <Film className="w-4 h-4" />
        </div>
        <p
          className={`font-display uppercase tracking-wide text-white leading-[1.05] ${
            compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
          }`}
        >
          {movie.title}
        </p>
        <p className="mt-1.5 text-[11px] text-slate-300/80 line-clamp-1">
          Sutradara: {movie.director}
        </p>
      </div>

      <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400">
        <span className="truncate">{movie.genreLabel}</span>
        <span className="font-mono shrink-0 ml-2">{movie.duration}</span>
      </div>
    </div>
  );
};
