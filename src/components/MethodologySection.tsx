import { CERTIFICATIONS, METHODOLOGY_PHASES, TESTIMONIALS } from '../data/companyData';

export function MethodologySection() {
  return (
    <>
      <section id="metodologi" className="py-20 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-4">
              Tahapan kerja yang transparan dan terkendali
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Setiap proyek berjalan dengan titik kendali mutu dan biaya yang disepakati bersama
              sejak fase perencanaan hingga masa pemeliharaan selesai.
            </p>
          </div>

          <div className="border-t border-slate-300 divide-y divide-slate-200">
            {METHODOLOGY_PHASES.map((phase) => (
              <div
                key={phase.step}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-2 flex items-baseline gap-3 md:block">
                  <p className="font-mono tabular-nums text-2xl font-semibold text-[#B45309]">
                    {phase.step}
                  </p>
                  <p className="font-mono text-xs text-slate-500 md:mt-1">{phase.duration}</p>
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-display text-xl font-bold text-[#0F172A] tracking-tight">
                    {phase.title}
                  </h3>
                </div>

                <div className="md:col-span-6 space-y-3">
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {phase.description}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500">
                    <span className="font-semibold text-[#0F172A]">Keluaran utama:</span>{' '}
                    {phase.output}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tentang" className="py-20 sm:py-24 bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/15">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Keselamatan kerja, legalitas, dan kepercayaan klien
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Beroperasi sejak 2002, PT Nusantara Karya Konstruksi menempatkan disiplin
                rekayasa dan keselamatan tenaga kerja di atas segalanya. Seluruh proyek diaudit
                berkala sesuai standar manajemen mutu dan lingkungan nasional maupun internasional.
              </p>
            </div>

            <div className="lg:col-span-7">
              <dl className="grid grid-cols-1 sm:grid-cols-2 border-t border-white/15 sm:border-t-0 divide-y sm:divide-y-0 divide-white/15 sm:gap-x-8 sm:gap-y-0">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.code}
                    className="py-4 sm:border-b border-white/15 flex flex-col justify-center"
                  >
                    <dt className="font-mono text-sm font-semibold text-white">
                      {cert.code}
                    </dt>
                    <dd className="text-sm text-slate-300 mt-1">{cert.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="pt-16">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mb-10">
              Catatan dari pemilik proyek
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {TESTIMONIALS.map((item) => (
                <figure
                  key={item.name}
                  className="bg-white/[0.04] border border-white/10 rounded-sm p-6 sm:p-7 flex flex-col justify-between"
                >
                  <blockquote className="text-sm sm:text-base text-slate-200 leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="pt-4 border-t border-white/10">
                    <p className="text-sm font-semibold text-white">{item.name}</p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {item.role}, {item.company}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">{item.projectRef}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
