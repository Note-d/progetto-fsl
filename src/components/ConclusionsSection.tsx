import { CONCLUSIONS } from '../data/stages';
import { useReveal } from '../hooks/useReveal';
import { SpotlightCard } from './SpotlightCard';

export function ConclusionsSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section id="conclusions" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Fine del Percorso 2026
          </span>
          <h2 className="section-title">
            Conclusioni <span className="italic-accent">Personali</span>
          </h2>
        </div>

        <div className="conclusions-grid">
          <SpotlightCard className="quote-card" glowColor="rgba(30, 58, 95, 0.14)">
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <h3 style={{ fontSize: '1.5rem', marginBottom: 14 }}>{CONCLUSIONS.reflectionTitle}</h3>
            {CONCLUSIONS.reflections.map((p, idx) => (
              <p key={idx} style={{ color: 'var(--ink-secondary)', marginTop: 0 }}>
                {p}
              </p>
            ))}
          </SpotlightCard>

          <SpotlightCard
            className="quote-card"
            glowColor="rgba(37, 99, 235, 0.18)"
            style={{ background: 'linear-gradient(155deg, #ffffff 0%, #eff6ff 100%)' }}
          >
            <span className="eyebrow" style={{ marginBottom: 12 }}>
              <span className="eyebrow-line" />
              Dopo il Diploma
            </span>
            <h3 style={{ fontSize: '1.5rem', marginBottom: 12 }}>{CONCLUSIONS.futureTitle}</h3>
            <p style={{ color: 'var(--ink-primary)', margin: 0 }}>{CONCLUSIONS.futureText}</p>

            <div className="tag-row" style={{ marginTop: 20 }}>
              <span className="tech-tag">Laurea in Informatica</span>
              <span className="tech-tag">Software Engineering</span>
              <span className="tech-tag">Full-Stack & Reti</span>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
