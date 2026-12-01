import type { StageId, StageInfo } from '../data/stages';
import { STUDENT_PROFILE } from '../data/stages';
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
        <div className="hero-grid">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              {STUDENT_PROFILE.track} · {STUDENT_PROFILE.classes}
            </span>

            <h1 className="hero-title">
              I miei <span className="italic-accent">Stage</span>
              <br />
              del 2026
            </h1>

            <p className="hero-subtitle">{STUDENT_PROFILE.subtitle}</p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                data-cursor="Esplora"
                onClick={onExplore}
              >
                <span>Esplora il percorso</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <a
                href="#conclusions"
                className="btn-ghost"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('conclusions')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Bilancio & Futuro
              </a>
            </div>
          </div>

          <div className="hero-orbit-panel" aria-label="Panoramica cronologica dei tre stage">
            <div className="orbit-ring orbit-ring-1" />
            <div className="orbit-ring orbit-ring-2" />

            <div className="orbit-core">
              <div className="orbit-core-year">3 Stage</div>
              <div className="orbit-core-caption">Gen — Ott 2026</div>
              <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 8 }}>
                Spagna & Italia
              </div>
            </div>

            {stages.map((stage, idx) => (
              <button
                key={stage.id}
                type="button"
                className={`orbit-node orbit-node-${idx + 1}`}
                data-cursor="Apri"
                onClick={() => onSelectStage(stage.id)}
              >
                <span className="orbit-dot" style={{ background: stage.accentColor }} />
                <span>{stage.company}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="quick-strip">
          {stages.map((stage) => (
            <SpotlightCard
              key={stage.id}
              glowColor={stage.accentGlow}
              cursorLabel="Dettagli"
              onClick={() => onSelectStage(stage.id)}
              style={{ padding: '22px 24px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.73rem',
                    fontWeight: 500,
                    color: stage.accentColor,
                  }}
                >
                  STAGE {stage.order} · {stage.countryFlag}
                </span>
                {stage.badge && (
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      padding: '3px 9px',
                      borderRadius: 999,
                      background: stage.accentSoft,
                      color: stage.accentColor,
                    }}
                  >
                    {stage.badge}
                  </span>
                )}
              </div>

              <h3 style={{ fontSize: '1.35rem', marginBottom: 4 }}>{stage.company}</h3>
              <div style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
                {stage.period}
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                {stage.location}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
