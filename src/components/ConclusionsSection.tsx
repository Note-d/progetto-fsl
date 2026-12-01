import { CONCLUSIONS } from '../data/stages';
import { useReveal } from '../hooks/useReveal';
import { Icon } from './Icon';
import { SpotlightCard } from './SpotlightCard';

export function ConclusionsSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section id="conclusioni" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Fine del Percorso 2026
            </span>
            <h2 className="section-title">
              Conclusioni <span className="italic-accent">Personali</span>
            </h2>
          </div>
        </div>

        <div className="conclusions-grid">
          <SpotlightCard className="conclusion-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span className="icon-box">
                <Icon name="layers" size={18} />
              </span>
              <h3 style={{ fontSize: '1.45rem' }}>{CONCLUSIONS.reflectionTitle}</h3>
            </div>

            {CONCLUSIONS.reflections.map((p, idx) => (
              <p key={idx} style={{ color: 'var(--ink-secondary)', marginTop: 0 }}>
                {p}
              </p>
            ))}
          </SpotlightCard>

          <SpotlightCard className="conclusion-card" style={{ background: 'var(--bg-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span className="icon-box">
                <Icon name="compass" size={18} />
              </span>
              <h3 style={{ fontSize: '1.45rem' }}>{CONCLUSIONS.futureTitle}</h3>
            </div>

            <p style={{ color: 'var(--ink-primary)', margin: 0 }}>{CONCLUSIONS.futureText}</p>

            <div className="tag-row" style={{ marginTop: 20 }}>
              <span className="tech-tag">Laurea in Informatica</span>
              <span className="tech-tag">Software Engineering</span>
              <span className="tech-tag">Full-Stack &amp; Reti</span>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
