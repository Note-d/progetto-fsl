interface NavbarProps {
  onNavigate: (id: string) => void;
  activeStageName: string;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Panoramica' },
  { id: 'stages', label: 'I 3 Stage' },
  { id: 'skills', label: 'Competenze' },
  { id: 'conclusions', label: 'Conclusioni' },
];

export function Navbar({ onNavigate, activeStageName }: NavbarProps) {
  return (
    <header className="top-navbar">
      <div className="top-navbar-inner">
        <a
          href="#home"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          <span className="brand-dot" aria-hidden="true" />
          <span>Haseeb Saif · FSL</span>
        </a>

        <nav className="nav-links" aria-label="Navigazione principale">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-link-btn"
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <span className="nav-pill-tag">{activeStageName}</span>
      </div>
    </header>
  );
}
