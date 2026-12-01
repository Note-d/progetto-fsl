import { useState } from 'react';
import type { StageInfo } from '../data/stages';
import { useReveal } from '../hooks/useReveal';
import { Icon } from './Icon';
import { SpotlightCard } from './SpotlightCard';

interface SkillsSectionProps {
  stages: StageInfo[];
}

export function SkillsSection({ stages }: SkillsSectionProps) {
  const [mode, setMode] = useState<'hard' | 'soft'>('hard');
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section id="competenze" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Mappa delle Competenze
            </span>
            <h2 className="section-title">
              Hard &amp; <span className="italic-accent">Soft Skills</span>
            </h2>
          </div>

          <div className="pill-toggle" role="group" aria-label="Filtra tipologia competenze">
            <button
              type="button"
              className={`pill-toggle-btn ${mode === 'hard' ? 'is-active' : ''}`}
              onClick={() => setMode('hard')}
            >
              Hard Skills
            </button>
            <button
              type="button"
              className={`pill-toggle-btn ${mode === 'soft' ? 'is-active' : ''}`}
              onClick={() => setMode('soft')}
            >
              Soft Skills
            </button>
          </div>
        </div>

        <div className="skills-grid">
          {stages.map((stage) => {
            const items = mode === 'hard' ? stage.hardSkills : stage.softSkills;
            return (
              <SpotlightCard key={stage.id} className="skill-card">
                <div className="skill-card-head">
                  <span className="mono-label">STAGE {stage.order}</span>
                  <span className="icon-box">
                    <Icon name={stage.icon} size={18} />
                  </span>
                </div>

                <h3 style={{ fontSize: '1.4rem', marginBottom: 4 }}>{stage.company}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', margin: '0 0 16px' }}>
                  {stage.location}
                </p>

                <div className="tag-row">
                  {items.map((item) => (
                    <span key={item} className="tech-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
