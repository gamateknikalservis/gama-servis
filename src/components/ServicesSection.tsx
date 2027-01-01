import { SERVICES } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

export function ServicesSection() {
  return (
    <section id="layanan" className="py-20 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-4">
              Lingkup pekerjaan dan keahlian rekayasa
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Kami menangani konstruksi dari pekerjaan tanah dan struktur utama hingga
              instalasi mekanikal-elektrikal terpadu di bawah satu kendali manajemen proyek.
            </p>
          </div>
          <p className="text-sm text-slate-500 max-w-xs lg:text-right">
            Seluruh pekerjaan mengacu pada standar SNI, spesifikasi Bina Marga, dan audit mutu ISO 9001:2015.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const isWide = service.span === 'wide';
            const hasImage = Boolean(service.image);

            return (
              <article
                key={service.number}
                className={`bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col justify-between ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                {hasImage ? (
                  <div className="grid grid-cols-1 md:grid-cols-12 items-stretch h-full">
                    <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <p className="font-mono tabular-nums text-xs font-medium text-[#B45309] mb-3">
                          {service.number}. Layanan Utama
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight mb-3">
                          {service.title}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                          {service.summary}
                        </p>
                        <ul className="space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 bg-[#0F172A] shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-8 pt-4 border-t border-slate-200 flex items-baseline justify-between gap-4">
                        <span className="text-xs font-medium text-slate-500">
                          {service.metricLabel}
                        </span>
                        <span className="font-mono tabular-nums text-xl font-semibold text-[#0F172A]">
                          {service.metricValue}
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-5 relative min-h-[260px] md:min-h-full bg-slate-900">
                      <ResilientImage
                        src={service.image!}
                        alt={service.imageAlt || service.title}
                        fallbackLabel={service.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="p-6 sm:p-8 flex flex-col justify-between h-full">
                    <div>
                      <p className="font-mono tabular-nums text-xs font-medium text-[#B45309] mb-3">
                        {service.number}. Bidang Konstruksi
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight mb-3">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                        {service.summary}
                      </p>
                      <ul
                        className={`space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700 ${
                          isWide ? 'sm:grid sm:grid-cols-3 sm:gap-4 sm:space-y-0' : ''
                        }`}
                      >
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 bg-[#0F172A] shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-4 border-t border-slate-200 flex items-baseline justify-between gap-4">
                      <span className="text-xs font-medium text-slate-500">
                        {service.metricLabel}
                      </span>
                      <span className="font-mono tabular-nums text-xl font-semibold text-[#0F172A]">
                        {service.metricValue}
                      </span>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
