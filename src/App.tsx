import { useState } from 'react';
import { CosmicBackdrop } from './components/CosmicBackdrop';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechOrbitSection } from './components/TechOrbitSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactFooter } from './components/ContactFooter';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#07080F] text-white">
      <CosmicBackdrop />
      <div className="relative z-10">
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <TechOrbitSection />
          <ProjectsSection />
          <ExperienceSection />
        </main>
        <ContactFooter onOpenResume={() => setResumeOpen(true)} />
      </div>

      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
    </div>
  );
}

export default App;
