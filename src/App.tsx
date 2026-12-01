import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { FloatingNav } from './components/FloatingNav';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';
import { StageExplorer } from './components/StageExplorer';
import { ConclusionsSection } from './components/ConclusionsSection';
import { STAGES, STUDENT_PROFILE, type StageId } from './data/stages';

export function App() {
  const [activeStageId, setActiveStageId] = useState<StageId>('reparalotodo');
  const [scrollProgress, setScrollProgress] = useState(0);

  const activeStage = STAGES.find((s) => s.id === activeStageId) ?? STAGES[0];

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectStage = (id: StageId) => {
    setActiveStageId(id);
    scrollToSection('stages');
  };

  const appThemeStyle = {
    '--stage-accent': activeStage.accentColor,
    '--stage-soft': activeStage.accentSoft,
    '--stage-glow': activeStage.accentGlow,
  } as CSSProperties;

  return (
    <div style={appThemeStyle}>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <CustomCursor />
      <Navbar onNavigate={scrollToSection} activeStageName={`${activeStage.order} · ${activeStage.company}`} />
      <FloatingNav onNavigate={scrollToSection} />

      <main>
        <Hero
          stages={STAGES}
          onSelectStage={handleSelectStage}
          onExplore={() => scrollToSection('stages')}
        />
        <StageExplorer
          stages={STAGES}
          activeStageId={activeStageId}
          onSelectStage={setActiveStageId}
        />
        <SkillsSection stages={STAGES} />
        <ConclusionsSection />
      </main>

      <footer className="footer">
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
