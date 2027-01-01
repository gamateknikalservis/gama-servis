import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquireSimilar: (project: ProjectItem) => void;
}

export function ProjectModal({ project, onClose, onInquireSimilar }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#09101D]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-sm shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white border-b border-slate-200">
          <p className="text-xs text-slate-500 truncate">
            <span className="font-mono">{project.blueprintCode}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{project.location}</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup rincian proyek"
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 rounded-sm transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {project.image ? (
          <div className="aspect-[16/9] w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt || project.title}
              fallbackLabel={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="bg-[#0F172A] blueprint-grid-dark px-6 py-10 border-b border-slate-200">
            <p className="font-mono text-xs text-slate-300 mb-2">
              Arsip Rekayasa · {project.blueprintCode}
            </p>
            <p className="text-sm text-slate-200 max-w-xl">
              Dokumentasi teknis untuk {project.client} — diselesaikan dalam {project.duration} dengan nilai kontrak {project.contractValue}.
            </p>
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-8">
          <div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] mb-3"
            >
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
              {project.summary}
            </p>
            <p className="text-sm font-medium text-[#0F172A] bg-slate-50 border border-slate-200 rounded-sm p-4">
              Hasil utama: {project.outcome}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-slate-200">
            <div>
              <p className="text-xs text-slate-500">Klien</p>
              <p className="text-sm font-semibold text-[#0F172A] mt-1">{project.client}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Durasi</p>
              <p className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] mt-1">
                {project.duration}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Skala</p>
              <p className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] mt-1">
                {project.areaOrLength}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Nilai Kontrak</p>
              <p className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] mt-1">
                {project.contractValue}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-display text-base font-bold text-[#0F172A] mb-3">
                Lingkup Pekerjaan
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {project.scope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 bg-[#B45309] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-base font-bold text-[#0F172A] mb-3">
                Spesifikasi Teknis
              </h4>
              <dl className="divide-y divide-slate-200 border border-slate-200 rounded-sm">
                {project.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm"
                  >
                    <dt className="text-slate-600">{spec.label}</dt>
                    <dd className="font-mono tabular-nums font-medium text-[#0F172A] text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Butuh estimasi biaya dan jadwal untuk proyek sejenis?
            </p>
            <button
              type="button"
              onClick={() => onInquireSimilar(project)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] bg-[#0F172A] hover:bg-[#B45309] text-white text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Diskusikan Proyek Serupa
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
