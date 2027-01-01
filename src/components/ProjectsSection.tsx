import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['Semua', 'Gedung', 'Infrastruktur', 'Industri'];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');

  const filteredProjects =
    activeCategory === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="proyek" className="py-20 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
              Portofolio proyek terpilih
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Rekam jejak penyelesaian fasilitas komersial, infrastruktur publik, dan kawasan
              industri dengan hasil terukur. Pilih proyek untuk melihat rincian teknis.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-sm self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group text-left flex flex-col h-full bg-white border border-slate-200 rounded-sm overflow-hidden hover:border-[#0F172A] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B45309]"
            >
              {project.image ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              ) : (
                <div className="relative aspect-[4/3] w-full bg-[#0F172A] blueprint-grid-dark border-b border-slate-200 p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                    <span>{project.blueprintCode}</span>
                    <span>{project.year}</span>
                  </div>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/15">
                      {project.specs.slice(0, 2).map((spec) => (
                        <div key={spec.label}>
                          <p className="text-[11px] text-slate-400">{spec.label}</p>
                          <p className="font-mono tabular-nums text-sm font-semibold text-white mt-0.5">
                            {spec.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs text-slate-500 mb-2">
                    <span>{project.category}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{project.location}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0F172A] tracking-tight mb-2 group-hover:text-[#B45309] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {project.outcome}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-mono tabular-nums font-medium text-slate-700">
                    {project.areaOrLength} · {project.contractValue}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0F172A] group-hover:text-[#B45309] transition-colors whitespace-nowrap shrink-0">
                    Rincian
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
