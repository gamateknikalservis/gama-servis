import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, PROOF_STATS } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  return (
    <section id="beranda" className="relative bg-[#09101D] text-white">
      <div className="relative min-h-[620px] lg:min-h-[700px] flex items-end pt-24 pb-14 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_IMAGE}
            alt="Konstruksi gedung perkantoran bertingkat tinggi pada senja hari dengan derek menara"
            fallbackLabel="Proyek Gedung Komersial — Jakarta"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#09101D] via-[#09101D]/65 to-[#09101D]/45"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#09101D]/90 via-[#09101D]/45 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-slate-300 tracking-wide mb-4">
              PT Nusantara Karya Konstruksi
              <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
              Jakarta &amp; Surabaya
              <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
              SBU Kualifikasi B1
            </p>

            <h1 className="font-display font-bold tracking-tight text-white text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.08] mb-6">
              Membangun struktur yang tahan lama, tepat waktu, dan terukur.
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-8">
              Kontraktor umum spesialis gedung komersial, infrastruktur jalan dan jembatan,
              serta kawasan industri di seluruh Indonesia dengan pengawasan rekayasa dan
              disiplin K3 bersertifikat.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] bg-[#B45309] hover:bg-[#92400E] text-white text-sm font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Konsultasi Proyek
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#proyek"
                className="inline-flex items-center text-sm font-semibold text-white hover:text-slate-200 border-b border-white/60 hover:border-white py-1 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Lihat Portofolio Proyek
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {PROOF_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-7 sm:py-8 flex flex-col ${
                  idx % 2 === 1 ? 'pl-5 sm:pl-8 lg:pl-8' : 'pr-4 lg:pr-8'
                } ${idx >= 2 ? 'lg:pl-8' : ''}`}
              >
                <dt className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
                  {stat.label}
                </dt>
                <dd className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-white tracking-tight -order-1">
                  {stat.value}
                </dd>
                <p className="text-xs text-slate-400 mt-1">{stat.detail}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
