import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { OFFICES } from '../data/companyData';

interface ContactSectionProps {
  preselectedType: string;
}

interface FormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  summary: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const PROJECT_TYPES = [
  'Konstruksi Gedung Komersial',
  'Infrastruktur & Jalan Raya',
  'Kawasan Industri & Pergudangan',
  'Desain & Rancang Bangun (Design-Build)',
  'Renovasi Struktural & Lainnya',
];

const INITIAL_VALUES: FormValues = {
  name: '',
  company: '',
  email: '',
  phone: '',
  projectType: PROJECT_TYPES[0],
  location: '',
  summary: '',
};

export function ContactSection({ preselectedType }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedType) {
      setValues((prev) => ({ ...prev, projectType: preselectedType }));
      setSubmittedRef(null);
    }
  }, [preselectedType]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Masukkan nama lengkap minimal 2 karakter.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Masukkan alamat email kantor atau pribadi yang valid.';
    }
    const cleanPhone = data.phone.replace(/[\s\-()+]/g, '');
    if (!/^\d{8,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Masukkan nomor telepon atau WhatsApp aktif (8–15 digit).';
    }
    if (data.location.trim().length < 2) {
      nextErrors.location = 'Cantumkan kota atau lokasi rencana proyek.';
    }
    if (data.summary.trim().length < 15) {
      nextErrors.summary = 'Jelaskan singkat lingkup pekerjaan atau perkiraan luas bangunan (minimal 15 karakter).';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const refNumber = `NKK-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedRef(refNumber);
    setErrors({});
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <section id="kontak" className="py-20 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-4">
                Ajukan permintaan penawaran proyek
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Kirimkan ringkasan rencana proyek Anda. Tim estimasi dan rekayasa kami akan
                menghubungi Anda dalam 1–2 hari kerja untuk jadwal tinjauan lokasi atau rapat teknis awal.
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {OFFICES.map((office) => (
                <div key={office.city} className="py-6 space-y-3">
                  <div>
                    <p className="text-xs font-medium text-[#B45309]">{office.label}</p>
                    <h3 className="font-display text-lg font-bold text-[#0F172A] mt-0.5">
                      {office.city}
                    </h3>
                  </div>
                  <div className="space-y-2 text-sm text-slate-600">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>{office.address}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                      <a
                        href={`tel:${office.phone.replace(/[^\d+]/g, '')}`}
                        className="font-mono tabular-nums hover:text-[#0F172A] transition-colors"
                      >
                        {office.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                      <a
                        href={`mailto:${office.email}`}
                        className="hover:text-[#0F172A] transition-colors break-all"
                      >
                        {office.email}
                      </a>
                    </p>
                    <p className="text-xs text-slate-500 pt-1">{office.hours}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-10">
              {submittedRef ? (
                <div className="py-8 space-y-6" role="status" aria-live="polite">
                  <div className="inline-flex items-center gap-2.5 text-emerald-800">
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <span className="text-sm font-semibold">Permintaan berhasil dicatat</span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#0F172A] mb-2">
                      Terima kasih, {values.name}.
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      Ringkasan kebutuhan Anda untuk kategori{' '}
                      <span className="font-semibold text-[#0F172A]">{values.projectType}</span>{' '}
                      di <span className="font-semibold text-[#0F172A]">{values.location}</span>{' '}
                      telah diteruskan ke divisi estimasi tender kami.
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-sm text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Nomor Referensi</dt>
                      <dd className="font-mono font-semibold text-[#0F172A] mt-0.5">
                        {submittedRef}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Konfirmasi dikirim ke</dt>
                      <dd className="font-medium text-[#0F172A] mt-0.5 break-all">
                        {values.email}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-xs text-slate-500">
                    Ini adalah simulasi formulir pada pratinjau aplikasi; tidak ada email eksternal yang dikirimkan.
                  </p>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] bg-[#0F172A] hover:bg-[#B45309] text-white text-sm font-semibold rounded-sm transition-colors cursor-pointer"
                  >
                    Kirim Permintaan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                        Nama Lengkap <span className="text-[#B45309]">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Contoh: Arif Pratama"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border rounded-sm text-[#0F172A] placeholder:text-slate-400 transition-colors ${
                          errors.name ? 'border-red-600' : 'border-slate-300 focus:border-[#0F172A]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                        Nama Perusahaan / Instansi
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={values.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        placeholder="Opsional"
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-300 rounded-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                        Alamat Email <span className="text-[#B45309]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="nama@perusahaan.co.id"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border rounded-sm text-[#0F172A] placeholder:text-slate-400 transition-colors ${
                          errors.email ? 'border-red-600' : 'border-slate-300 focus:border-[#0F172A]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                        Telepon / WhatsApp <span className="text-[#B45309]">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="0812 3456 7890"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono tabular-nums bg-white border rounded-sm text-[#0F172A] placeholder:font-sans placeholder:text-slate-400 transition-colors ${
                          errors.phone ? 'border-red-600' : 'border-slate-300 focus:border-[#0F172A]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="projectType" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                        Kategori Pekerjaan
                      </label>
                      <select
                        id="projectType"
                        value={values.projectType}
                        onChange={(e) => handleChange('projectType', e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-300 rounded-sm text-[#0F172A] focus:border-[#0F172A] transition-colors"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="location" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                        Lokasi Proyek <span className="text-[#B45309]">*</span>
                      </label>
                      <input
                        id="location"
                        type="text"
                        value={values.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                        placeholder="Contoh: Cikarang, Bekasi"
                        aria-invalid={Boolean(errors.location)}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border rounded-sm text-[#0F172A] placeholder:text-slate-400 transition-colors ${
                          errors.location ? 'border-red-600' : 'border-slate-300 focus:border-[#0F172A]'
                        }`}
                      />
                      {errors.location && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.location}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="summary" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                      Ringkasan Kebutuhan Proyek <span className="text-[#B45309]">*</span>
                    </label>
                    <textarea
                      id="summary"
                      rows={4}
                      value={values.summary}
                      onChange={(e) => handleChange('summary', e.target.value)}
                      placeholder="Tuliskan perkiraan luas lahan/bangunan, jumlah lantai, target mulai pekerjaan, atau dokumen gambar yang sudah tersedia."
                      aria-invalid={Boolean(errors.summary)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#0F172A] placeholder:text-slate-400 transition-colors resize-y ${
                        errors.summary ? 'border-red-600' : 'border-slate-300 focus:border-[#0F172A]'
                      }`}
                    />
                    {errors.summary && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.summary}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Seluruh data proyek dijaga kerahasiaannya sesuai perjanjian non-pengungkapan standar.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] bg-[#0F172A] hover:bg-[#B45309] text-white text-sm font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Kirim Permintaan Penawaran
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
