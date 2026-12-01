import type { CSSProperties } from 'react';
import type { StageId, StageInfo } from '../data/stages';
import { useReveal } from '../hooks/useReveal';
import { SpotlightCard } from './SpotlightCard';

interface StageExplorerProps {
  stages: StageInfo[];
  activeStageId: StageId;
  onSelectStage: (id: StageId) => void;
}

export function StageExplorer({ stages, activeStageId, onSelectStage }: StageExplorerProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const activeStage = stages.find((s) => s.id === activeStageId) ?? stages[0];

  return (
    <section id="stages" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Ordine Cronologico · 2026
          </span>
          <h2 className="section-title">
            Tre tappe di <span className="italic-accent">crescita</span>
          </h2>
          <p className="section-desc">
            Seleziona uno stage dalla timeline per esplorarne contesto, attività svolte, stack tecnologico e sfide affrontate.
          </p>
        </div>

        <div className="timeline-bar" role="tablist" aria-label="Selettore cronologico stage">
          {stages.map((stage) => {
            const isActive = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-cursor={isActive ? 'Attivo' : 'Apri'}
                className={`timeline-step ${isActive ? 'is-active' : ''}`}
                style={
                  {
                    '--step-accent': stage.accentColor,
                    '--step-soft': stage.accentSoft,
                    '--step-glow': stage.accentGlow,
                  } as CSSProperties
                }
                onClick={() => onSelectStage(stage.id)}
              >
                <div className="step-top">
                  <span className="step-order">STAGE {stage.order}</span>
                  {stage.badge && <span className="step-badge">{stage.badge}</span>}
                </div>
                <div className="step-company">{stage.company}</div>
                <div className="step-meta">{stage.period}</div>
                <div className="step-meta" style={{ fontSize: '0.82rem' }}>
                  {stage.location}
                </div>
              </button>
            );
          })}
        </div>

        <article
          key={activeStage.id}
          className="stage-panel"
          style={
            {
              '--stage-accent': activeStage.accentColor,
              '--stage-soft': activeStage.accentSoft,
              '--stage-glow': activeStage.accentGlow,
            } as CSSProperties
          }
        >
          <div className="stage-header">
            <div>
              <div className="stage-chips">
                <span className="chip">{activeStage.period}</span>
                <span className="chip chip-neutral">{activeStage.location}</span>
                {activeStage.badge && <span className="chip">{activeStage.badge}</span>}
              </div>
              <h3 className="stage-title">{activeStage.company}</h3>
              <div className="stage-role">
                {activeStage.role} · <span style={{ fontWeight: 400 }}>{activeStage.sector}</span>
              </div>
            </div>

            {activeStage.referenceUrl && (
              <a
                href={activeStage.referenceUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
                data-cursor="Visita"
              >
                <span>Sito Stage Precedente</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
          </div>

          <p style={{ fontSize: '1.08rem', color: 'var(--ink-primary)', marginTop: 22, fontWeight: 500 }}>
            {activeStage.tagline}
          </p>

          <div className="stage-body-grid">
            <div>
              <h4 className="subhead">Contesto Aziendale</h4>
              {activeStage.overview.map((paragraph, i) => (
                <p key={i} style={{ color: 'var(--ink-secondary)', marginTop: 0 }}>
                  {paragraph}
                </p>
              ))}

              <h4 className="subhead" style={{ marginTop: 24 }}>
                Tecnologie & Strumenti
              </h4>
              <div className="tag-row">
                {activeStage.hardSkills.map((skill) => (
                  <span key={skill} className="tech-tag">
                    {skill}
                  </span>
                ))}
              </div>

              {activeStage.mentors && activeStage.mentors.length > 0 && (
                <div style={{ marginTop: 22, display: 'grid', gap: 6 }}>
                  <h4 className="subhead" style={{ marginBottom: 4 }}>
                    Riferimenti & Tutor
                  </h4>
                  {activeStage.mentors.map((mentor) => (
                    <div key={mentor.label} style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                      <strong style={{ color: 'var(--ink-primary)' }}>{mentor.label}:</strong> {mentor.value}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h4 className="subhead">Attività Principali</h4>
              <ul className="task-list">
                {activeStage.activities.map((activity) => (
                  <li key={activity} className="task-item">
                    {activity}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {activeStage.phases && activeStage.phases.length > 0 && (
            <div style={{ marginTop: 32 }}>
              <h4 className="subhead">Progressione Didattica (dal Diario Giornaliero)</h4>
              <div className="phases-grid">
                {activeStage.phases.map((phase) => (
                  <div key={phase.title} className="phase-card">
                    <div className="phase-date">{phase.periodLabel}</div>
                    <div className="phase-title">{phase.title}</div>
                    <p className="phase-summary">{phase.summary}</p>
                    <div className="tag-row">
                      {phase.highlights.map((item) => (
                        <span key={item} className="tech-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <SpotlightCard
            tilt={false}
            glowColor={activeStage.accentGlow}
            style={{
              marginTop: 28,
              padding: '20px 24px',
              background: activeStage.accentSoft,
              borderColor: 'rgba(176, 215, 255, 0.7)',
            }}
          >
            <h4 className="subhead" style={{ color: activeStage.accentColor, marginBottom: 6 }}>
              Sfida & Crescita · {activeStage.challengeTitle}
            </h4>
            <p style={{ margin: 0, color: 'var(--ink-primary)' }}>{activeStage.challengeText}</p>
          </SpotlightCard>
        </article>
      </div>
    </section>
  );
}
