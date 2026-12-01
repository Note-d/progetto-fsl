import type { CSSProperties } from 'react';
import { useState } from 'react';
import type { StageInfo } from '../data/stages';
import { useReveal } from '../hooks/useReveal';
import { SpotlightCard } from './SpotlightCard';

interface SkillsSectionProps {
  stages: StageInfo[];
}

export function SkillsSection({ stages }: SkillsSectionProps) {
  const [mode, setMode] = useState<'hard' | 'soft'>('hard');
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section id="skills" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 20,
            marginBottom: 28,
          }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Mappa delle Competenze
            </span>
            <h2 className="section-title">
              Hard & <span className="italic-accent">Soft Skills</span>
            </h2>
          </div>

          <div className="skills-toggle-bar" role="group" aria-label="Filtra tipologia competenze">
            <button
              type="button"
              className={`skills-toggle-btn ${mode === 'hard' ? 'is-active' : ''}`}
              onClick={() => setMode('hard')}
            >
              Hard Skills
            </button>
            <button
              type="button"
              className={`skills-toggle-btn ${mode === 'soft' ? 'is-active' : ''}`}
              onClick={() => setMode('soft')}
            >
              Soft Skills
            </button>
          </div>
        </div>

        <div className="skills-matrix">
          {stages.map((stage) => {
            const items = mode === 'hard' ? stage.hardSkills : stage.softSkills;
            return (
              <SpotlightCard
                key={stage.id}
                className="skill-pillar"
                glowColor={stage.accentGlow}
                style={{ '--stage-accent': stage.accentColor, '--stage-soft': stage.accentSoft } as CSSProperties}
              >
                <div className="skill-pillar-head" style={{ gap: 12 }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.73rem',
                      color: stage.accentColor,
                      fontWeight: 500,
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                    }}
                  >
                    STAGE {stage.order}
                  </span>
                  <span style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', textAlign: 'right' }}>
                    {stage.location}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.45rem', marginBottom: 6 }}>{stage.company}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginTop: 0, marginBottom: 16 }}>
                  {stage.sector}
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
