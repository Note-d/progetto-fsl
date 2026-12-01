import { useEffect, useRef, useState } from 'react';
import { ConclusionsSection } from './components/ConclusionsSection';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';
import { StageExplorer } from './components/StageExplorer';
import { STAGES, STUDENT_PROFILE, type StageId } from './data/stages';

export function App() {
  const [activeStageId, setActiveStageId] = useState<StageId>('reparalotodo');
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / docHeight));
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectStage = (id: StageId) => {
    setActiveStageId(id);
    scrollToSection('esperienze');
  };

  return (
    <div>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <Navbar onNavigate={scrollToSection} />

      <main>
        <Hero
          stages={STAGES}
          onSelectStage={handleSelectStage}
          onExplore={() => scrollToSection('esperienze')}
        />
        <StageExplorer
          stages={STAGES}
          activeStageId={activeStageId}
          onSelectStage={setActiveStageId}
        />
        <GallerySection />
        <SkillsSection stages={STAGES} />
        <ConclusionsSection />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>{STUDENT_PROFILE.name}</strong> · {STUDENT_PROFILE.classes} · {STUDENT_PROFILE.track}
          </div>
          <div>Reparalotodo · Sistematica · Overtime (Erasmus+)</div>
        </div>
      </footer>
    </div>
  );
}

export default App;
