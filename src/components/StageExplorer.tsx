import type { StageId, StageInfo } from '../data/stages';
import { useReveal } from '../hooks/useReveal';
import { Icon } from './Icon';

interface StageExplorerProps {
  stages: StageInfo[];
  activeStageId: StageId;
  onSelectStage: (id: StageId) => void;
}

export function StageExplorer({ stages, activeStageId, onSelectStage }: StageExplorerProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const activeStage = stages.find((s) => s.id === activeStageId) ?? stages[0];

  return (
    <section id="esperienze" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Ordine Cronologico · 2026
            </span>
            <h2 className="section-title">
              Tre tappe di <span className="italic-accent">crescita</span>
            </h2>
            <p className="section-desc">
              Seleziona uno stage per esaminare contesto aziendale, mansioni principali, tecnologie utilizzate e sfide affrontate.
            </p>
          </div>
        </div>

        <div className="segmented-bar" role="tablist" aria-label="Selettore cronologico stage">
          {stages.map((stage) => {
            const isActive = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`segmented-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectStage(stage.id)}
              >
                <div className="tab-head">
                  <span className="mono-label">STAGE {stage.order}</span>
                  {stage.badge && <span className="badge-pill">{stage.badge}</span>}
                </div>
                <div className="tab-company">{stage.company}</div>
                <div className="tab-meta">{stage.period}</div>
                <div className="tab-meta">{stage.location}</div>
              </button>
            );
          })}
        </div>

        <article key={activeStage.id} className="stage-frame">
          <div className="stage-inner">
            <div className="stage-header">
              <div>
                <div className="stage-meta-row">
                  <span className="meta-chip is-accent">
                    <Icon name="calendar" size={14} />
                    {activeStage.period}
                  </span>
                  <span className="meta-chip">
                    <Icon name="pin" size={14} />
                    {activeStage.location}
                  </span>
                  {activeStage.badge && <span className="meta-chip">{activeStage.badge}</span>}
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
                  className="btn-secondary"
                >
                  <span>Sito precedente</span>
                  <Icon name="arrow-up-right" size={16} />
                </a>
              )}
            </div>

            <p style={{ fontSize: '1.06rem', color: 'var(--ink-primary)', marginTop: 20, fontWeight: 500 }}>
              {activeStage.tagline}
            </p>

            <div className="stage-grid">
              <div>
                <h4 className="subhead">Contesto Aziendale</h4>
                {activeStage.overview.map((paragraph, idx) => (
                  <p key={idx} style={{ color: 'var(--ink-secondary)', marginTop: 0 }}>
                    {paragraph}
                  </p>
                ))}

                <h4 className="subhead" style={{ marginTop: 22 }}>
                  Tecnologie &amp; Strumenti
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
                      Riferimenti &amp; Tutor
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
                      <Icon name="check" size={16} className="task-check" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {activeStage.phases && activeStage.phases.length > 0 && (
              <div style={{ marginTop: 28 }}>
                <h4 className="subhead">Progressione Didattica (dal Diario Giornaliero)</h4>
                <div className="phases-grid">
                  {activeStage.phases.map((phase) => (
                    <div key={phase.title} className="phase-card">
                      <div className="mono-label" style={{ color: 'var(--accent)' }}>
                        {phase.periodLabel}
                      </div>
                      <h5 style={{ fontFamily: 'var(--font-display)', fontSize: '1.12rem', margin: '4px 0 6px' }}>
                        {phase.title}
                      </h5>
                      <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', margin: '0 0 10px' }}>
                        {phase.summary}
                      </p>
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

            <div className="challenge-callout">
              <h4 className="subhead" style={{ color: 'var(--accent)', marginBottom: 6 }}>
                Sfida &amp; Crescita · {activeStage.challengeTitle}
              </h4>
              <p style={{ margin: 0, color: 'var(--ink-primary)' }}>{activeStage.challengeText}</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
