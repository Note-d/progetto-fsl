import { useEffect, useState } from 'react';

interface FloatingNavProps {
  onNavigate: (id: string) => void;
}

const DRAWER_LINKS = [
  { id: 'home', label: 'Home & Introduzione', tag: '00' },
  { id: 'stages', label: 'Timeline dei 3 Stage', tag: '01–03' },
  { id: 'skills', label: 'Mappa Competenze', tag: 'Skills' },
  { id: 'conclusions', label: 'Bilancio & Futuro', tag: 'Final' },
];

/**
 * Bottom-left floating navigation orb and slide-out drawer.
 */
export function FloatingNav({ onNavigate }: FloatingNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelect = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <button
        type="button"
        className={`fab-btn ${open ? 'is-open' : ''}`}
        aria-label={open ? 'Chiudi menu rapido' : 'Apri menu rapido'}
        aria-expanded={open}
        data-cursor={open ? 'Chiudi' : 'Menu'}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {open && <div className="drawer-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}

      <aside className={`drawer-panel ${open ? 'is-open' : ''}`} aria-label="Menu laterale">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Navigazione
          </span>
          <h3 style={{ marginTop: 12, fontSize: '1.5rem' }}>
            Percorso <span className="italic-accent">FSL 2026</span>
          </h3>

          <div className="drawer-nav-list">
            {DRAWER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                className="drawer-nav-item"
                onClick={() => handleSelect(link.id)}
              >
                <span>{link.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-secondary)' }}>
                  {link.tag}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
          <div style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>Haseeb Saif</div>
          <div>Informatica e Telecomunicazioni · 4BIA → 5^BIA</div>
        </div>
      </aside>
    </>
  );
}
