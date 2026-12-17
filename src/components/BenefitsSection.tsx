import React from 'react';
import { CloudDownload, Film, MonitorSmartphone, ShieldCheck } from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  return (
    <section id="keunggulan" className="py-16 sm:py-20 bg-[#060913]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wider text-amber-400 mb-2">
            Kenapa Pilih GDRIVEFILM?
          </p>
          <h2 className="font-display headline-balance text-3xl sm:text-5xl text-white tracking-tight">
            Solusi Nonton Film Indonesia &amp; Box Office yang Jernih dan Hemat
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-6">
          <div className="md:col-span-4 rounded-2xl bg-[#0B1120] border border-slate-800 p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
                <Film className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">01</span>
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                01. 500++ Film Indonesia &amp; Luar Negeri Full HD
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed max-w-xl">
                Arsip lengkap mulai dari film Indonesia terlaris hingga Box Office Hollywood, Anime, dan Drakor terbaru. Gambar tajam 720p–1080p dengan audio jernih dan Subtitle Indonesia rapi.
              </p>
            </div>
          </div>

          <div className="md:col-span-2 rounded-2xl bg-[#0B1120] border border-slate-800 p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
                <CloudDownload className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">02</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">
                02. Streaming &amp; Download Sepuasnya
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Putar langsung online dari Google Drive atau unduh ke memori perangkat untuk ditonton saat perjalanan tanpa buffering.
              </p>
            </div>
          </div>

          <div className="md:col-span-2 rounded-2xl bg-[#0B1120] border border-slate-800 p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
                <MonitorSmartphone className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">03</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">
                03. Lancar di Semua Perangkat
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Kompatibel di HP Android, iPhone, iPad, Laptop/PC, dan Smart TV melalui browser atau aplikasi Google Drive.
              </p>
            </div>
          </div>

          <div className="md:col-span-4 rounded-2xl bg-[#0B1120] border border-slate-800 p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">04</span>
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                04. Akses Resmi Bergaransi Penuh &amp; Bebas Iklan
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed max-w-xl">
                Tidak perlu berhadapan dengan situs bajakan penuh iklan judi atau pop-up berbahaya. Link Google Drive langsung aktif ke akun kamu dan bergaransi penuh selama masa berlangganan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
