export function Footer() {
  return (
    <footer className="bg-white text-slate-600 py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200">
          <div className="md:col-span-5 space-y-3">
            <a
              href="#beranda"
              className="font-display text-lg font-bold tracking-tight text-[#0F172A]"
            >
              Nusantara Konstruksi
            </a>
            <p className="text-sm leading-relaxed max-w-sm">
              PT Nusantara Karya Konstruksi. Kontraktor umum untuk gedung komersial,
              infrastruktur sipil, dan fasilitas industri di Indonesia sejak 2002.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-[#0F172A] tracking-wide">
              Navigasi
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#layanan" className="hover:text-[#0F172A] transition-colors">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#proyek" className="hover:text-[#0F172A] transition-colors">
                  Portofolio Proyek
                </a>
              </li>
              <li>
                <a href="#metodologi" className="hover:text-[#0F172A] transition-colors">
                  Metodologi Kerja
                </a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-[#0F172A] transition-colors">
                  Sertifikasi &amp; Klien
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-[#0F172A] tracking-wide">
              Kontak Langsung
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Jakarta: Gedung Karya Graha Lt. 12, Jl. M.H. Thamrin Kav. 48</li>
              <li>
                Telepon:{' '}
                <a
                  href="tel:02150824190"
                  className="font-mono tabular-nums hover:text-[#0F172A] transition-colors"
                >
                  (021) 5082 4190
                </a>
              </li>
              <li>
                Email:{' '}
                <a
                  href="mailto:penawaran@nusantarakonstruksi.co.id"
                  className="hover:text-[#0F172A] transition-colors"
                >
                  penawaran@nusantarakonstruksi.co.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© 2026 PT Nusantara Karya Konstruksi. Seluruh hak cipta dilindungi.</p>
          <p>ISO 9001:2015 · ISO 45001:2018 · SBU Kualifikasi B1</p>
        </div>
      </div>
    </footer>
  );
}
