import { useEffect, useState } from 'react';
import { Icon } from './Icon';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'esperienze', label: 'Esperienze' },
  { id: 'galleria', label: 'Galleria' },
  { id: 'competenze', label: 'Competenze' },
  { id: 'conclusioni', label: 'Conclusioni' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelect = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a
            href="#home"
            className="brand-link"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('home');
            }}
          >
            <span className="brand-mark" aria-hidden="true">
              HS
            </span>
            <span>Haseeb Saif</span>
          </a>

          <nav className="desktop-nav" aria-label="Navigazione principale">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="nav-item"
                onClick={() => handleSelect(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Navigazione mobile">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="mobile-drawer-item"
              onClick={() => handleSelect(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </>
  );
}
