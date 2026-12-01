import type { StageId, StageInfo } from '../data/stages';
import { STUDENT_PROFILE } from '../data/stages';
import { Icon } from './Icon';
import { SpotlightCard } from './SpotlightCard';

interface HeroProps {
  stages: StageInfo[];
  onSelectStage: (id: StageId) => void;
  onExplore: () => void;
}

export function Hero({ stages, onSelectStage, onExplore }: HeroProps) {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-layout">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {STUDENT_PROFILE.track} · {STUDENT_PROFILE.classes}
          </span>

          <h1 className="hero-title">
            I miei <span className="italic-accent">Stage</span> del 2026
          </h1>

          <p className="hero-subtitle">{STUDENT_PROFILE.subtitle}</p>

          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={onExplore}>
              <span>Esplora le esperienze</span>
              <Icon name="arrow-right" size={18} />
            </button>

            <a
              href="#galleria"
              className="btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('galleria')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Galleria tecnica
            </a>
          </div>
        </div>

        <div className="bento-strip">
          {stages.map((stage) => (
            <SpotlightCard key={stage.id} onClick={() => onSelectStage(stage.id)}>
              <div className="bento-card-inner">
                <div className="bento-card-surface">
                  <div className="bento-top">
                    <span className="mono-label">STAGE {stage.order}</span>
                    <span className="icon-box">
                      <Icon name={stage.icon} size={18} />
                    </span>
                  </div>

                  <div>
                    <h2 style={{ fontSize: '1.45rem', marginBottom: 4 }}>{stage.company}</h2>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                      {stage.period}
                    </div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                      {stage.location}
                    </div>
                  </div>

                  <div className="bento-top">
                    {stage.badge ? (
                      <span className="badge-pill">{stage.badge}</span>
                    ) : (
                      <span />
                    )}
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: 'var(--accent)',
                      }}
                    >
                      Dettagli <Icon name="arrow-right" size={15} />
                    </span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
