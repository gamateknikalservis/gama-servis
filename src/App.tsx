/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MethodologySection } from './components/MethodologySection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import type { ProjectItem } from './data/companyData';

const CATEGORY_TO_PROJECT_TYPE: Record<ProjectItem['category'], string> = {
  Gedung: 'Konstruksi Gedung Komersial',
  Infrastruktur: 'Infrastruktur & Jalan Raya',
  Industri: 'Kawasan Industri & Pergudangan',
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [preselectedType, setPreselectedType] = useState('');

  const scrollToContact = () => {
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInquireSimilar = (project: ProjectItem) => {
    setPreselectedType(CATEGORY_TO_PROJECT_TYPE[project.category]);
    setSelectedProject(null);
    window.setTimeout(() => {
      scrollToContact();
    }, 80);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onRequestQuote={scrollToContact} />

      <main>
        <HeroSection onRequestQuote={scrollToContact} />
        <ServicesSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <MethodologySection />
        <ContactSection preselectedType={preselectedType} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquireSimilar={handleInquireSimilar}
      />
    </div>
  );
}
