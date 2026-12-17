import React, { useState } from 'react';
import { Check, ChevronDown, MessageCircle, ShoppingBag } from 'lucide-react';
import {
  FAQ_ITEMS,
  PRICING_PACKAGES,
  SHOPEE_OFFICIAL_URL,
  buildOrderMessage,
  buildWhatsAppUrl,
} from '../data/movies';

interface PricingAndFaqSectionProps {
  selectedTitles: string[];
}

export const PricingAndFaqSection: React.FC<PricingAndFaqSectionProps> = ({ selectedTitles }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      <section
        id="paket"
        className="py-16 sm:py-24 bg-gradient-to-b from-[#090E1B] to-[#060913] border-t border-slate-800/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-wider text-amber-400 mb-2">
              Promo Akses Resmi Google Drive
            </p>
            <h2 className="font-display headline-balance text-4xl sm:text-5xl text-white tracking-tight">
              Pilih Paket Akses Film Anda
            </h2>
            <p className="text-slate-300 text-sm mt-3">
              Order langsung lewat <strong className="text-emerald-400">WhatsApp lebih hemat</strong> karena bebas biaya admin marketplace.
              {selectedTitles.length > 0 && (
                <span className="block mt-1.5 text-amber-300 font-medium">
                  {selectedTitles.length} judul film pilihanmu akan otomatis dilampirkan saat klik tombol WhatsApp.
                </span>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {PRICING_PACKAGES.map((pkg) => {
              const waLink = buildWhatsAppUrl(buildOrderMessage(pkg.name, selectedTitles));
              return (
                <div
                  key={pkg.id}
                  className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                    pkg.isPopular
                      ? 'bg-[#0E172D] border-2 border-amber-400'
                      : 'bg-[#0B1120] border border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h3 className="text-xl font-bold text-white">{pkg.durationLabel}</h3>
                      <span
                        className={`text-xs font-semibold ${
                          pkg.isPopular ? 'text-amber-400' : 'text-emerald-400'
                        }`}
                      >
                        {pkg.savingsLabel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mb-6">{pkg.monthlyNote}</p>

                    <div className="mb-6 pb-6 border-b border-slate-800">
                      <span className="font-mono tabular-nums text-slate-400 line-through text-sm block">
                        Rp {pkg.originalPrice}
                      </span>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-amber-400 font-bold text-lg">Rp</span>
                        <span
                          className={`font-mono tabular-nums font-bold tracking-tight ${
                            pkg.isPopular ? 'text-4xl sm:text-5xl text-amber-400' : 'text-4xl text-white'
                          }`}
                        >
                          {pkg.price}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-3 text-sm text-slate-200 mb-8">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Beli via WA (Lebih Murah)</span>
                    </a>
                    <p className="text-[11px] text-center text-emerald-400 font-medium">
                      Tanpa biaya admin · Aktivasi 1–5 menit
                    </p>
                    <a
                      href={SHOPEE_OFFICIAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <ShoppingBag className="w-4 h-4 text-orange-400" />
                      <span>Checkout via Shopee Official</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="faq" className="py-16 sm:py-20 bg-[#060913] border-t border-slate-800/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold tracking-wider text-amber-400 mb-2">Tanya Jawab</p>
            <h2 className="font-display headline-balance text-3xl sm:text-5xl text-white tracking-tight">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl bg-[#0B1120] border transition-colors ${
                    isOpen ? 'border-amber-400/50' : 'border-slate-800'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-semibold text-sm sm:text-base text-white focus-visible:outline-2 focus-visible:outline-amber-400 rounded-2xl"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-amber-400 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-300 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
